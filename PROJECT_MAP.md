# Project map

Use this file when you want to work manually or with a small/free LLM. It explains where things live without requiring the whole project in context.

## Run the project

```powershell
npm install
npm run dev
```

Open `http://127.0.0.1:8765`.

## Check before pushing

```powershell
npm run check
```

For visual work, also inspect the pages in the browser. The screenshot helper is:

```powershell
npm run screenshots
```

## Main editing areas

| What you want to change | Start here |
| --- | --- |
| Alex aneurysm story text/order | `js/stories/aneurysm/story.js` |
| Miriam dissection story text/order | `js/stories/dissection/story.js` |
| Visual styling values | `css/tokens.css` |
| Flow timing (one loop length and speed for arrows, pathlines and particles) | `js/stories/flowTiming.js` |
| Visual budget of the 3D flow exports (share of pathlines / particles shown per file, matched screen coverage; `?budget=full` shows all) | `js/stories/flowBudget.js`, measured with `node tools/measure-flow-coverage.mjs` (dev server running; `verify` checks the current values) |
| Final visual overrides | `css/global.css`, `css/components/flat-*.css` |
| Split story layout | `css/components/split-story.css` |
| Chapter openers | `js/components/chapterOpener.js`, `css/components/chapter-opener.css` |
| Text, images, references | `js/components/basicElements.js` |
| Statistics plots | `js/components/dataVisuals.js` |
| Clinical infographics | `js/components/clinicalElements.js` |
| 3D model viewer | `js/modules/ui/InlineModelViewer.js` |
| 3D model labels | `inlineModel.labels` in the story files, `js/modules/ui/ModelLabels.js`, `css/components/model-labels.css` (open a story with `?pickLabels` and click the model to log an anchor) |
| Step infographics (scan to model, flow simulation) | `processSteps` elements in the story files, `js/components/processSteps.js`, `css/components/process-steps.css`; boundary planes in `js/modules/ui/boundaryPlanes.js` |
| Story validation | `js/stories/validateStory.js` |

## Live pages

| Page | File |
| --- | --- |
| Dashboard / story selection | `index.html` |
| Alex aneurysm story | `scrollytelling-aneurysm.html` |
| Miriam dissection story | `scrollytelling-dissection.html` |
| Shared ending with both outlooks | `ending.html`, `css/components/ending-page.css`, `css/components/ending-outlooks.css` |

## Assets

| Asset type | Folder |
| --- | --- |
| Story images and CT slices | `assets/story_images/` |
| Aorta surface models | `assets/models/` |
| Flow visualization GLBs | `assets/models/flow/` |
| FlowVisAnalyzer particle exports with per-frame colors | `assets/models/flow/TBAD_pulsed_particles_2cycles.glb` (Miriam), `Aneurism_pulsed_particles_2cycles.glb` (Alex) and `Healthy_pulsed_particles_2cycles.glb` (reference aorta, both stories), read by `js/modules/ui/flowvisParticles.js` (loader in `vendor/flowvis/`). Do not run gltfpack on them: it drops the color table. |
| FlowVisAnalyzer compact pathline exports (grow/shrink by shader rule) | `TBAD_pathlines_2cycles.glb` (Miriam), `Aneurism_pathlines_2cycles.glb` (Alex) and `Healthy_pathlines_2cycles.glb` (reference aorta, both stories), played by `js/modules/ui/flowLineReveal.js`; vendor README in `assets/models/flow/glb-line-reveal/`. `loopSeconds` in a flow variant sets the cycle (2 s = in step with the reference aorta). In metres, so they need larger `framingScale` values (about 0.5–1) than the old exports. |
| Third-party Three.js files | `vendor/three/` |

## Story structure

Each story file is declarative. Most edits should only touch fields like:

- `title`
- `text`
- `caption`
- `reference`
- `items`
- `src`
- `alt`

Avoid changing section `id` values unless you also update navigation and any matching CSS.

## Element types

Common story elements include:

- `text`
- `heading`
- `image`
- `reference`
- `symptomBars`
- `diagnosticPath`
- `treatmentDecision`
- `preventionTimeline`
- `imagingComparison`
- `modelPlaceholder`

When adding a new element type, register it in `js/stories/storySchema.js`, render it in `js/modules/storyRenderer.js`, and add the component renderer under `js/components/`.

## Study versions of the flow visuals

The URL parameter `?view=illustration|lines|particles` (default `lines`; outside the study remembered in this browser, also for `ending.html`; with a SoSci `?token=` only the URL counts) picks one version for every flow figure: hand-drawn illustrations, 3D pathlines or 3D particles. `js/modules/flowView.js` rewrites the story before rendering:

- A section with both `inlineModel` and `inlineIllustration` keeps only one of them.
- A `modelPlaceholder` keeps only its `flowIllustration` or the `flowVariants` entry whose `view` matches.
- Any story object can carry `flowViews: { illustration: {...}, particles: {...} }` to change its fields for one version; `null` removes a field.

How each version was made (from the CTA scan to the 3D model, then the simulation or the hand-drawn outline and arrows) is explained per version under "How this view was made" in the flow sections (`alex-flow-overview`, `s11`). The info popup in the first paragraph of those sections only says what the view is and is not (calculated or drawn, not measured).

`npm run check` validates and renders all three versions.

Animated flow arrows of the illustration version: export the Figma frame (drawing plus arrows) as SVG and run `node tools/extract-flow-arrows.js <frame.svg> js/stories/<story>/flowArrows.js <exportName>`. Pass the result as `flowIllustration.arrows` (or `healthyArrows`) with the still drawing as `src`; `js/modules/ui/flowArrows.js` grows and reseeds the arrows over it in rounds and shows them still with reduced motion. When each arrow starts is set with an optional `timing` list next to the arrows (see `js/components/flowArrowLayer.js`; Alex's flow section has an example); without it, the arrows start one after another in the Figma layer order.

Side-by-side sizes in the flow comparison: the 3D viewers scale every model to fill the view, so `framingScale` / `comparisonFramingScale` in `flowVariants` set how large each aorta appears; the drawings take `flowIllustration.scale` / `healthyScale` (below 1 shrinks one drawing). Keep the healthy and the affected aorta at a similar size when exports change.

## SoSci study flow

SoSci (`https://befragungen.ovgu.de/TheAortaProject/`) randomizes view and story order in `?q=base` and links to the dashboard as `index.html?token=<caseToken()>&order=1|2&c=<code of story 1>` (`js/studyConditions.js` has the six codes, one per story and view); there only that story can be started (to `story.html` with the same parameters) and the other is greyed out. For tests without SoSci, `index.html?token=test` (any token starting with `test`) draws view and order in the app. Until `SOSCI_LIVE` in `js/studyFlow.js` is set to `true` at the start of the study, every return link goes to the SoSci pretest links (`act=…`, valid until 09.12.2026) instead of `?q=…`; afterwards only `?mode=pretest` or a `test…` token does. Neither the story nor the view can be read or switched in a participant's URL; there is no free story choice, and the story pages have no dashboard link. With a `token` (study mode) only `c` counts; `?view=` and a version saved in the browser are ignored. The button at the end of a story leads to `?q=qnr2` (aneurysm) or `?q=qnr3` (dissection) with `token`, `order`, `shown` (code actually rendered), `next` (code of the other story in the same view) and the usage data; SoSci links on to `story.html?…&c=<next>` after story 1 and straight to its final questionnaire `qnr4` after story 2. `ending.html` is not part of the study; it stays for the public site and the dev panel. Full flow and parameters: header of `js/studyFlow.js`.

Developer mode (`js/devPanel.js`, `css/components/dev-panel.css`): while `ALWAYS_VISIBLE` in `js/devPanel.js` is `true` (for demos; set it to `false` before the study starts) the panel shows on every page for everyone. Otherwise add `?dev` to any page, dashboard included (remembered in this browser, `?dev=0` closes it); it also shows during SoSci runs in that browser. The panel switches page (dashboard, Alex, Miriam, ending), view (drawings / pathlines / particles) and density (matched / full); during a run these swap the condition code and keep the token. "Pipeline off" makes this browser ignore the token (both stories open, `?view=` works, no questionnaire buttons) until switched on again (`aorta-pipeline` in localStorage, `js/studyConditions.js`). "Start test run" opens `index.html?token=test-dev`, which draws a condition. Participants never get `?dev`; without it the panel stays hidden.

Fallback only: `index.html?…&first=aneurysm|dissection` opens the dashboard with just the `first` story available and the other greyed out (without `first` both are open).

The "Continue to the questions" button at the end of a story appears once every blood-flow section (`studyMetric`) has been in view; until then a note explains why it is missing. After each story the link also carries usage data from `js/modules/studyMetrics.js`: `story_total` (seconds the whole story page was viewed, tab in the foreground), `flow_read` and `flow_prog` (seconds the sections with `studyMetric` in the story data lay under the middle of the window while the tab was in the foreground) and `popups` (`name:count,…` for every info window that was opened, name from its term or label; not `info`, which SoSci reserves). Also `flow_read_n` / `flow_prog_n` (how often each section was entered), `sec_s` / `sec_n` (seconds and entries for every story section, comma-separated in story order), `max_sec` (furthest section reached, 1-based) and `completed` (1 = last section reached), `drags` / `drag_s` (how often the 3D views were turned and the seconds spent dragging), `models_ok` (1 / 0 / na for the 3D views in those sections), `load_s` (their longest loading time), `webgl` (1 / 0: whether the browser can draw 3D), `reduced_motion` (1 / 0), `device` (mobile / tablet / desktop) and `vw` (window width). Counts and times survive a reload in the same tab. Full list in the header of `js/modules/studyMetrics.js`.

Affordance rule (`css/components/affordance.css`, loaded last): red marks what can be clicked, and only that. Info terms in the body text are red with a dotted underline and a small "+" badge; image hotspots are filled red "+" markers with a white ring (no animation, like every other button) and a "Click the + marker for details" label on the image; values and labels inside charts and visuals that cannot be clicked use the text color.

AI labels (AITS, ai-label.science): `js/components/aiLabel.js` and `css/components/ai-label.css`. Each story file has an `aiLabel` (`TXT-G`, AI-generated text reviewed by a cardiologist), shown under the first chapter title before any body text. The footer of every page carries the combined line `TXT-G · IMG-G · COD-G` (stories, portraits, website code); the portraits' alt texts say they are AI-generated. The labels are identical in every study condition.

## Current data sources

- Alex aneurysm case: VMR `0021_H_AO_MFS`, case `0129_0000`.
- Miriam dissection case: see source text in `js/stories/dissection/story.js`.
- Alex flow GLBs: `assets/models/flow/alex-marfan-pathlines-many.glb` and `assets/models/flow/alex-marfan-pathlines-sparse.glb`.
- Alex surface/CT export helper: `tools/export-new-aneurysm-assets.js`.

## Small LLM prompt

```text
Read PROJECT_MAP.md, AGENTS.md, and docs/EDITING_GUIDE.md.
Change only the files needed for: <task>.
Keep section IDs stable.
Do not edit unrelated files.
Run npm run check and summarize the result.
```
