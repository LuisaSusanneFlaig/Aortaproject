// Records the MP4 loops for the preference block of the final questionnaire:
// the same scene once as pathlines and once as particles, identical except
// for the flow representation.
//
//   node tools/capture-study-clips.mjs              both stories
//   node tools/capture-study-clips.mjs alex         one story (alex | miriam)
//   FFMPEG=<path to ffmpeg> node tools/capture-study-clips.mjs   (if ffmpeg is not on PATH)
//   CAPTURE_BASE=http://127.0.0.1:8765 node tools/capture-study-clips.mjs   (local dev server)
//
// Scenes: the affected aorta in the flow comparison of each story (STORIES).
//   alex    step `alex-flow-overview`: the only 3D view of the aneurysm sac
//           with the main flow (`alex-how-to-read-blood-flow` shows the
//           reference aorta)
//   miriam  step `s11`: the only 3D view of the tear with flow in the true
//           and the false channel (`s2` is the anatomy without flow,
//           `how-to-read-blood-flow` the reference aorta)
// The story's own viewer is used unchanged: same model,
// visual budget (js/stories/flowBudget.js), framing, rotation, shift, colors,
// wall material and speed. Only the canvas is resized to 1280 x 720 (the
// camera keeps its position and vertical field of view, so the model fills
// the same share of the frame height as in the story) and the clock is
// driven per frame instead of in real time. The labels, buttons and text are
// HTML around the canvas and never appear in it.
//
// Default source is the published site, so the renderer settings match what
// participants get (no antialiasing for flow views there; on localhost the
// viewer switches antialiasing on).
//
// Loop: one round of both views lasts FLOW_LOOP_SECONDS (5 s,
// js/stories/flowTiming.js; pathlines grow and shrink once, particles are
// released once), so ROUNDS rounds at FPS frames per second end exactly where
// they begin. The script checks that the frame after the last equals the first.
//
// Output in study-clips/: <story>_lines.mp4, <story>_particles.mp4 (H.264,
// yuv420p, no audio, faststart), a still of each and
// capture-info-<story>.json.
import { mkdirSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { FLOW_LOOP_SECONDS } from '../js/stories/flowTiming.js';

const BASE = process.env.CAPTURE_BASE || 'https://luisasusanneflaig.github.io/Aortaproject';
const FFMPEG = process.env.FFMPEG || 'ffmpeg';
const OUT = 'study-clips';
const WIDTH = 1280;
const HEIGHT = 720;
const FPS = 30;
const ROUNDS = 2; // 2 x 5 s = 10 s
const FRAMES = Math.round(FLOW_LOOP_SECONDS * ROUNDS * FPS);
const STILL_FRAME = Math.round(FLOW_LOOP_SECONDS * FPS * 0.4); // flow well under way
const CRF = 23;
const VIEWS = ['lines', 'particles'];
// page: story page; model: part of the affected aorta's file name.
const STORIES = {
    alex: { page: 'scrollytelling-aneurysm.html', step: 'alex-flow-overview', model: 'Aneurism' },
    miriam: { page: 'scrollytelling-dissection.html', step: 's11', model: 'TBAD' }
};
const SELECTED = process.argv[2] ? [process.argv[2]] : Object.keys(STORIES);
if (SELECTED.some((name) => !STORIES[name])) throw new Error(`Unknown story; use ${Object.keys(STORIES).join(' or ')}`);

async function openScene(browser, story, view) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    // Dark theme (the default), pipeline and study mode untouched: no token.
    await page.goto(`${BASE}/${story.page}?view=${view}`);
    const selector = '.flow-comparison-viewers [data-inline-model]';
    await page.waitForSelector(selector, { state: 'attached', timeout: 120000 });
    await page.evaluate(async ({ selector, model }) => {
        const container = [...document.querySelectorAll(selector)].find((element) => element.dataset.modelUrl.includes(model));
        container.dataset.captureTarget = '';
        container.scrollIntoView({ block: 'center' });
        if (!container.classList.contains('is-loaded')) {
            container.inlineModelViewer.hasStarted = false;
            await container.inlineModelViewer.init();
        }
    }, { selector, model: story.model });
    await page.waitForFunction(() => document.querySelector('[data-capture-target]').classList.contains('is-loaded'), null, { timeout: 300000 });

    // Freeze the viewer: no own render loop, no resizing, fixed canvas size.
    const setup = await page.evaluate(({ width, height }) => {
        const container = document.querySelector('[data-capture-target]');
        const viewer = container.inlineModelViewer;
        if (viewer.animationFrame) cancelAnimationFrame(viewer.animationFrame);
        viewer.animationFrame = null;
        viewer.startAnimationLoop = () => {};
        viewer.resizeObserver?.disconnect();
        viewer.visibilityObserver?.disconnect();
        window.__capture = viewer;

        // Background: the color the canvas sits on in the story.
        let element = container;
        let background = 'rgb(0, 0, 0)';
        while (element) {
            const color = getComputedStyle(element).backgroundColor;
            if (color && color !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(color)) { background = color; break; }
            element = element.parentElement;
        }
        const [r, g, b] = background.match(/\d+/g).map(Number);
        viewer.renderer.setPixelRatio(1);
        viewer.renderer.setSize(width, height, false);
        viewer.renderer.setClearColor((r << 16) | (g << 8) | b, 1);
        viewer.camera.aspect = width / height;
        viewer.camera.updateProjectionMatrix();
        const round = (value) => Math.round(value * 1e5) / 1e5;
        const vector = ({ x, y, z }) => [round(x), round(y), round(z)];
        return {
            model: container.dataset.modelUrl,
            storyViewerSize: [container.clientWidth, container.clientHeight],
            background,
            antialias: viewer.renderer.getContextAttributes().antialias,
            camera: {
                position: vector(viewer.camera.position),
                target: vector(viewer.controls.target),
                fov: viewer.camera.fov,
                near: round(viewer.camera.near),
                far: round(viewer.camera.far)
            },
            rotationY: Number(container.dataset.rotationY) || 0,
            framingScale: viewer.framingScale,
            speed: viewer.animationSpeed,
            loopSeconds: Number(container.dataset.loopSeconds) || null
        };
    }, { width: WIDTH, height: HEIGHT });
    return { page, setup };
}

// Frame at `seconds` of story time (real seconds since the round started),
// the way the comparison viewers drive their shared clock.
async function frameAt(page, seconds) {
    const dataUrl = await page.evaluate((seconds) => {
        const viewer = window.__capture;
        viewer.mixer.setTime(seconds);
        viewer.syncInstancedMeshes?.();
        viewer.renderer.render(viewer.scene, viewer.camera);
        return viewer.renderer.domElement.toDataURL('image/png');
    }, seconds);
    return Buffer.from(dataUrl.split(',')[1], 'base64');
}

async function pixelDifference(page, first, second) {
    return page.evaluate(async ([a, b]) => {
        const load = (src) => new Promise((resolve) => { const image = new Image(); image.onload = () => resolve(image); image.src = src; });
        const [imageA, imageB] = await Promise.all([load(a), load(b)]);
        const canvas = new OffscreenCanvas(imageA.width, imageA.height);
        const context = canvas.getContext('2d');
        context.drawImage(imageA, 0, 0);
        const dataA = context.getImageData(0, 0, imageA.width, imageA.height).data;
        context.drawImage(imageB, 0, 0);
        const dataB = context.getImageData(0, 0, imageB.width, imageB.height).data;
        let changed = 0;
        for (let index = 0; index < dataA.length; index += 4) {
            if (Math.abs(dataA[index] - dataB[index]) + Math.abs(dataA[index + 1] - dataB[index + 1]) + Math.abs(dataA[index + 2] - dataB[index + 2]) > 6) changed += 1;
        }
        return changed / (dataA.length / 4);
    }, [first, second].map((buffer) => `data:image/png;base64,${buffer.toString('base64')}`));
}

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const name of SELECTED) {
    const story = STORIES[name];
    const info = { story: name, step: story.step, source: BASE, width: WIDTH, height: HEIGHT, fps: FPS, rounds: ROUNDS, roundSeconds: FLOW_LOOP_SECONDS, frames: FRAMES, clips: {} };
    for (const view of VIEWS) {
        const { page, setup } = await openScene(browser, story, view);
        const frameDir = join(OUT, `frames_${name}_${view}`);
        rmSync(frameDir, { recursive: true, force: true });
        mkdirSync(frameDir, { recursive: true });
        for (let frame = 0; frame < FRAMES; frame += 1) {
            const png = await frameAt(page, frame / FPS);
            writeFileSync(join(frameDir, `frame_${String(frame).padStart(4, '0')}.png`), png);
            if (frame === STILL_FRAME) writeFileSync(join(OUT, `${name}_${view}_still.png`), png);
        }
        // Seamless loop: the frame after the last must equal the first.
        const loopDifference = await pixelDifference(page, await frameAt(page, 0), await frameAt(page, FRAMES / FPS));
        await page.close();

        const file = join(OUT, `${name}_${view}.mp4`);
        execFileSync(FFMPEG, ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(frameDir, 'frame_%04d.png'),
            '-c:v', 'libx264', '-preset', 'slow', '-crf', String(CRF), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', file]);
        rmSync(frameDir, { recursive: true, force: true });
        info.clips[view] = { file, bytes: statSync(file).size, loopDifference, ...setup };
        console.log(`${name} ${view}: ${file} ${(statSync(file).size / 1e6).toFixed(2)} MB, loop difference ${(loopDifference * 100).toFixed(3)} % of pixels`);
    }
    writeFileSync(join(OUT, `capture-info-${name}.json`), `${JSON.stringify(info, null, 2)}
`);
    console.log(JSON.stringify(info.clips, null, 2));
}
await browser.close();
