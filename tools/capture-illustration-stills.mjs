// Stills of the illustration version for the preference block of the final
// questionnaire, to sit next to the 3D stills of tools/capture-study-clips.mjs.
//
//   node tools/capture-illustration-stills.mjs          both stories
//   node tools/capture-illustration-stills.mjs miriam   one story (alex | miriam)
//   CAPTURE_BASE=http://127.0.0.1:8765 node tools/capture-illustration-stills.mjs
//
// Same scene as the clips: the affected aorta in the flow comparison step.
// The arrows (js/modules/ui/flowArrows.js) are frozen at the moment the 3D
// stills show (STILL_SECONDS into the round). Labels are hidden, as in the 3D
// stills, where they are HTML around the canvas.
//
// Output in study-clips/: <story>_illustration_still.png
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { FLOW_LOOP_SECONDS } from '../js/stories/flowTiming.js';

const BASE = process.env.CAPTURE_BASE || 'https://luisasusanneflaig.github.io/Aortaproject';
const OUT = 'study-clips';
// Matches STILL_FRAME in capture-study-clips.mjs.
const STILL_SECONDS = FLOW_LOOP_SECONDS * 0.4;
const SCALE = 2; // device pixels per CSS pixel
const STORIES = {
    alex: { page: 'scrollytelling-aneurysm.html', step: 'alex-flow-overview' },
    miriam: { page: 'scrollytelling-dissection.html', step: 's11' }
};
const SELECTED = process.argv[2] ? [process.argv[2]] : Object.keys(STORIES);
if (SELECTED.some((name) => !STORIES[name])) throw new Error(`Unknown story; use ${Object.keys(STORIES).join(' or ')}`);

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const name of SELECTED) {
    const story = STORIES[name];
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SCALE });
    await page.goto(`${BASE}/${story.page}?view=illustration`);
    // The affected aorta is the second panel (the first is the reference aorta).
    const selector = `[data-step-id="${story.step}"] .flow-illustration-panel:last-child .labelled-image, #${story.step} .flow-illustration-panel:last-child .labelled-image`;
    const image = page.locator(selector).first();
    await image.waitFor({ state: 'attached', timeout: 120000 });
    // The visual column of a sticky step appears only once the reader has
    // scrolled into the step: scroll down in small steps until it shows.
    await page.evaluate((step) => document.getElementById(step).scrollIntoView({ block: 'start' }), story.step);
    for (let tries = 0; tries < 40 && !(await image.isVisible()); tries += 1) {
        await page.mouse.wheel(0, 150);
        await page.waitForTimeout(250);
    }
    await page.waitForTimeout(1500); // fade-in of the visual column
    await page.waitForFunction((selector) => {
        const element = document.querySelector(selector);
        const media = element?.querySelector('img, video');
        return element?.querySelector('[data-flow-arrows]')?.flowArrowSequence && media && (media.complete ?? true) && element.getBoundingClientRect().width > 0;
    }, selector, { timeout: 60000 });
    const source = await page.evaluate(({ selector, seconds }) => {
        const element = document.querySelector(selector);
        element.querySelectorAll('.model-label').forEach((label) => { label.style.visibility = 'hidden'; });
        // The drawing is shifted over the panel heading in some stories.
        element.closest('.flow-illustration-panel').querySelector('h3').style.visibility = 'hidden';
        // Freeze the round: the render loop keeps drawing, the time no longer moves.
        const sequence = element.querySelector('[data-flow-arrows]').flowArrowSequence;
        sequence.time = seconds * 1000 * sequence.scale;
        sequence.scale = 0;
        return element.querySelector('img, video').getAttribute('src');
    }, { selector, seconds: STILL_SECONDS });
    await page.waitForTimeout(800);
    const file = join(OUT, `${name}_illustration_still.png`);
    await image.screenshot({ path: file, animations: 'disabled' });
    console.log(`${name}: ${file} (drawing ${source})`);
    await page.close();
}
await browser.close();
