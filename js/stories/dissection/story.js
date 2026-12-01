import { FLOW_LOOP_SECONDS, FLOW_SPEED, LOOP_SECONDS } from '../flowTiming.js';
import { healthyIllustrationArrows, healthyIllustrationLabels, healthyIllustrationSrc, healthyModelLabels } from '../healthyReferenceLabels.js';
import { miriamFlowArrows } from './flowArrows.js';

const flowModelBase = 'assets/models/flow/optimized/';

// 3D anchors: [x, y, z] fractions of the vessel wall box, shared by the anatomy,
// pathline and particle exports of this aorta. Pick new ones with ?pickLabels.
const miriamModelLabels = [
    { text: 'Aortic arch', anchor: [0.283, 0.857, 0.441], side: 'left' },
    { text: 'Entry tear (flap begins)', anchor: [0.628, 0.856, 0.785], side: 'right' },
    // Centers of the white (true) and red (false) lumen lines of the flow export.
    { text: 'True lumen', anchor: [0.775, 0.674, 0.618], side: 'right', behindFlap: true },
    { text: 'False lumen', anchor: [0.778, 0.62, 0.799], side: 'left' },
    { text: 'End of the flap', anchor: [0.42, 0.165, 0.615], side: 'left' }
];

// Image anchors: [x, y] fractions of the anatomy illustration; the flow
// animation is the same drawing at a smaller size.
const miriamIllustrationLabels = [
    { text: 'Aortic arch', anchor: [0.505, 0.298], side: 'left' },
    { text: 'Entry tear (flap begins)', anchor: [0.596, 0.298], side: 'right' },
    // The darker band drawn inside the wall is the false lumen.
    { text: 'True lumen', anchor: [0.695, 0.5], side: 'right' },
    { text: 'False lumen', anchor: [0.642, 0.5], side: 'left' },
    { text: 'End of the flap', anchor: [0.491, 0.786], side: 'left' }
];

// In the flow comparison the affected aorta labels only what the dissection flap changes;
// her aorta before the dissection, beside it, names the regions.
const miriamFlowFindings = ['Entry tear (flap begins)', 'True lumen', 'False lumen', 'End of the flap'];
const miriamFlowModelLabels = miriamModelLabels.filter((label) => miriamFlowFindings.includes(label.text));
// In the flow drawing, no arrow may cross a label. The texts sit left of the
// drawing (no room on the right in the side-by-side panel), so the true-lumen
// dot sits left of the white arrow, and the false-lumen dot lower down, where
// the false channel lies on the outer side and the red arrow is still away.
const miriamFlowIllustrationAnchors = {
    'True lumen': { anchor: [0.624, 0.5], side: 'left' },
    'False lumen': { anchor: [0.546, 0.619], side: 'left' }
};
const miriamFlowIllustrationLabels = miriamIllustrationLabels
    .filter((label) => miriamFlowFindings.includes(label.text))
    .map((label) => ({ ...label, ...miriamFlowIllustrationAnchors[label.text] }));

export const dissectionStory = {

    title: 'Aortic Dissection',
    nav: [
        { href: '#definition-statistics', label: 'Definition' },
        { href: '#s2', label: 'Anatomy' },
        { href: '#s8', label: 'Symptoms' },
        { href: '#s9', label: 'Diagnosis' },
        { href: '#s11', label: 'Prognosis' },
        { href: '#s13', label: 'Treatment' },
        { href: '#s17', label: 'Prevention' }
    ],
    sections: [
        {
            id: 'definition-statistics',
            title: 'Aortic Dissection in Numbers',
            scrollMode: 'sequence',
            className: 'statistics-overview',
            timelineLabel: 'Context',
            paragraphs: [],
            elements: [
                {
                    type: 'text',
                    text: 'Aortic dissection is rare, but it can be deadly. The circle chart stands for 100,000 people: the five dots are the cases diagnosed each year, the seven squares an estimate of cases that go undetected. Where the tear begins matters most, as the pie chart shows. Type A, about 60–65% of cases, involves the first part of the aorta and usually requires immediate treatment. Type B, about 35–40%, begins farther down, beyond the arteries to the head. Miriam\'s dissection is Type B, the red slice.',
                    infoPopup: {
                        title: 'estimate',
                        text: 'Dots: diagnosed cases per year, averaged across studies worldwide. Squares: an estimate of undetected cases from Berlin and Brandenburg, where also counting dissections found only at autopsy gave about 12 cases per 100,000 people.'
                    }
                },
                {
                    type: 'aorticStat',
                    variant: 'incidence'
                },
                {
                    type: 'aorticStat',
                    variant: 'split'
                },
                {
                    type: 'reference',
                    text: [
                        'Gouveia e Melo R, et al. A systematic review and meta-analysis of the incidence of acute aortic dissections in population-based studies. Journal of Vascular Surgery. 2022;75(2):709–720. https://doi.org/10.1016/j.jvs.2021.08.080',
                        'Kurz SD, et al. Insight into the incidence of acute aortic dissection in the German region of Berlin and Brandenburg. International Journal of Cardiology. 2017;241:326–329. https://doi.org/10.1016/j.ijcard.2017.05.024',
                        'Smedberg C, et al. Incidence, presentation and outcome of acute aortic dissection: results from a population-based study. Open Heart. 2024;11(1):e002595. https://doi.org/10.1136/openhrt-2023-002595'
                    ]
                }
            ]
        },
        {
            id: 's2',
            title: 'Aortic Anatomy',
            scrollMode: 'sticky',
            timelineLabel: 'Dissected aorta',
            className: 'model-section miriam-aorta-model-section',
            inlineIllustration: {
                src: 'assets/story_images/miriam_dissection_illustration.png',
                alt: 'Illustration of Miriam’s dissected aorta with a second channel within the vessel wall.',
                labels: miriamIllustrationLabels
            },
            inlineModel: {
                url: `${flowModelBase}dissection_anatomy.glb`,
                label: 'Miriam\'s dissected aorta',
                mode: 'flow',
                legend: false,
                rotationX: 0,
                rotationY: -1.5708,
                rotationZ: 0,
                framingScale: 0.9,
                rotationHint: true,
                labels: miriamModelLabels
            },
            paragraphs: [],
            elements: [
                {
                    type: 'text',
                    text: 'Before the tear, Miriam\'s aorta had a single channel. Its wall has three layers. In a dissection, blood enters through a tear in the inner layer and pushes between the layers, splitting the wall apart.'
                },
                {
                    type: 'text',
                    text: 'The original channel is called the true lumen; the new channel inside the wall is the false lumen. From then on, blood flows through two channels.'
                },
                {
                    type: 'text',
                    text: 'In Miriam\'s aorta, the entry tear lies just beyond the aortic arch. From there, a flap divides the aorta into the true and the false lumen until it ends further down.'
                },
                {
                    type: 'reference',
                    text: [
                        'Wilson NM, et al. The Vascular Model Repository: A Public Resource of Medical Imaging Data and Blood Flow Simulation Results. Journal of Medical Devices. 2013;7(4):040923. https://doi.org/10.1115/1.4025983. Dataset 0246_H_AO_AOD: pre-dissection aortic geometry and follow-up case material.',
                        'Bäumler K, et al. Assessment of Aortic Dissection Remodeling With Patient-Specific Fluid–Structure Interaction Models. IEEE Transactions on Biomedical Engineering. 2025;72(3):953–964. https://doi.org/10.1109/TBME.2024.3480362'
                    ]
                }
            ]
        },
        {
            id: 'how-to-read-blood-flow',
            // Dwell time is sent to SoSci (js/modules/studyMetrics.js).
            studyMetric: 'flow_read',
            title: 'How to Read Blood Flow',
            scrollMode: 'sticky',
            timelineLabel: 'Dissected aorta',
            className: 'model-section miriam-flow-reading-section',
            inlineIllustration: {
                src: healthyIllustrationSrc,
                arrows: healthyIllustrationArrows,
                alt: 'Animated illustration of blood flowing through Miriam\'s aorta before the dissection, from the heart through the arch and down the descending aorta.',
                labels: healthyIllustrationLabels
            },
            inlineModel: {
                url: 'assets/models/flow/Healthy_pathlines_2cycles.glb',
                label: 'Simulated blood flow through Miriam\'s aorta before the dissection, shown as colored lines',
                mode: 'flow',
                legend: false,
                rotationX: 0,
                rotationY: -1.5708,
                rotationZ: 0,
                // Pathlines and particles use the same framing and speed
                // (js/stories/flowTiming.js).
                framingScale: 0.92,
                animationFps: 20,
                animationSpeed: FLOW_SPEED,
                loopSeconds: LOOP_SECONDS,
                rotationHint: true,
                labels: healthyModelLabels,
                flowViews: {
                    particles: {
                        url: 'assets/models/flow/Healthy_pulsed_particles_2cycles.glb',
                        label: 'Simulated blood flow through Miriam\'s aorta before the dissection, shown as moving particles',
                        framingScale: 0.92,
                        animationSpeed: FLOW_SPEED
                    }
                }
            },
            paragraphs: [],
            elements: [
                {
                    type: 'text',
                    text: 'To read the flow in Miriam\'s dissected aorta, first look at her own aorta, scanned years before the tear. Because of Marfan syndrome it was not perfectly healthy, but it still had a single channel.'
                },
                {
                    type: 'text',
                    text: 'Here, blood moves as one orderly stream from the heart through the arch and down into the body. This is called laminar flow, the baseline for Miriam\'s aorta later on.',
                    infoPopup: {
                        title: 'laminar flow',
                        text: 'In laminar flow, blood moves in layers that slide past each other, fastest in the middle and slower near the wall, with hardly any swirling.'
                    }
                },
                {
                    type: 'text',
                    text: 'Flow also matters for blood clots. Virchow\'s triad names three conditions that make a clot more likely: slow or disturbed flow, a damaged vessel wall, and blood that clots easily. After a dissection, two can come together: blood slows and swirls in the false lumen, and the torn wall is exposed. In type B dissections like Miriam\'s, a partly clotted false lumen has been linked to a higher risk later on, so doctors watch it closely.',
                    infoPopup: {
                        title: 'Virchow\'s triad',
                        text: 'Virchow\'s triad names three conditions that favour a blood clot: slow or disturbed flow, an injured vessel wall, and blood that clots easily. Usually several act together. It is named after the pathologist Rudolf Virchow.'
                    }
                },
                {
                    type: 'reference',
                    text: [
                        'Bäumler K, Rolf-Pissarczyk M, Schussnig R, Fries TP, Mistelbauer G, Pfaller MR. 0246_H_AO_AOD (Version 1). Stanford Digital Repository. 2025. https://doi.org/10.25740/nj140cs3237. Pre-dissection aortic geometry of the same patient as Miriam\'s dissected aorta.',
                        'Wilson NM, et al. The Vascular Model Repository: A Public Resource of Medical Imaging Data and Blood Flow Simulation Results. Journal of Medical Devices. 2013;7(4):040923. https://doi.org/10.1115/1.4025983',
                        'Bagot CN, Arya R. Virchow and his triad: a question of attribution. British Journal of Haematology. 2008;143(2):180–190. https://doi.org/10.1111/j.1365-2141.2008.07323.x',
                        'Tsai TT, Evangelista A, Nienaber CA, et al. Partial Thrombosis of the False Lumen in Patients with Acute Type B Aortic Dissection. New England Journal of Medicine. 2007;357(4):349–359. https://doi.org/10.1056/NEJMoa063232'
                    ]
                }
            ]
        },
        {
            id: 's8',
            title: 'Clinical Symptoms',
            scrollMode: 'sequence',
            timelineLabel: 'Acute',
            className: 'miriam-symptoms-section',
            paragraphs: [],
            elements: [
                {
                    type: 'text',
                    text: 'A dissection like Miriam\'s usually starts with strong warning signs. The chart shows how often each sign was reported by 1,891 people with acute Type B dissection, Miriam\'s type, in an international registry (IRAD). Still, no single sign proves a dissection.'
                },
                {
                    type: 'symptomBars',
                    subtitle: '1,891 people with acute Type B dissection',
                    items: [
                        { icon: 'bolt', label: 'Severe or worst-ever pain', value: 88.7, color: '#c83c48', info: 'Many people describe a tearing or ripping pain unlike any before. It needs urgent medical assessment.' },
                        { icon: 'rib_cage', label: 'Chest or back pain', value: 88.7, color: '#c83c48', info: 'The pain can sit in the chest, the back or both; its location alone cannot confirm a dissection.' },
                        { icon: 'acute', label: 'Sudden onset', value: 85.4, color: '#c83c48', info: 'The pain reaches full strength within moments instead of building up slowly.' },
                        { icon: 'blood_pressure', label: 'High blood pressure', value: 64.6, color: '#c83c48', info: 'High blood pressure strains the aortic wall over years and is common in people with Type B dissection.' },
                        { icon: 'hand_bones', label: 'Migrating pain', value: 16.8, color: '#c83c48', info: 'The pain can move as the tear extends, for example from the chest toward the back or abdomen.' }
                    ]
                },
                {
                    type: 'text',
                    text: 'Symptoms can also be atypical: confusion, fainting, weakness or numbness when the tear reduces blood flow to the brain, spinal cord or a limb, sometimes with hardly any pain. Such cases are easily missed at first.'
                },
                {
                    type: 'reference',
                    text: [
                        'Deutsche Gesellschaft für Gefäßchirurgie und Gefäßmedizin. S2k-Leitlinie Typ-B-Aortendissektion (section 5.1, table 4). AWMF-Register 004-034. 2022. https://register.awmf.org/assets/guidelines/004-034l_S2k_Typ_B_Aortendissektion_2022-05.pdf',
                        'Pape LA, et al. Presentation, Diagnosis, and Outcomes of Acute Aortic Dissection: 17-Year Trends From the International Registry of Acute Aortic Dissection. Journal of the American College of Cardiology. 2015;66(4):350–358. https://doi.org/10.1016/j.jacc.2015.05.029',
                        'Park SW, Hutchison S, Mehta RH, et al. Association of Painless Acute Aortic Dissection With Increased Mortality. Mayo Clinic Proceedings. 2004;79(10):1252–1257. https://doi.org/10.4065/79.10.1252'
                    ]
                }
            ]
        },
        {
            id: 's9',
            title: 'Diagnostic Procedures',
            scrollMode: 'sequence',
            timelineLabel: 'Acute',
            className: 'miriam-diagnosis-infographic-section',
            paragraphs: [],
            elements: [
                {
                    type: 'text',
                    text: 'For Miriam, everything has to happen fast: a suspected dissection is an emergency. Bedside checks and blood tests, including D-dimer, show how urgent it is and whether organs may lack blood, but only imaging can confirm the diagnosis.',
                    infoPopup: {
                        title: 'D-dimer',
                        text: 'D-dimer is released when a blood clot breaks down. In people with a low likelihood of dissection, a negative result can help rule it out. Many other conditions also raise it, so a positive result proves nothing on its own.'
                    }
                },
                {
                    type: 'diagnosticPath',
                    items: [
                        {
                            icon: 'genetics_svg',
                            title: 'Marfan Risk',
                            info: 'Marfan syndrome or a known aortic disease makes clinicians think of a dissection earlier, so they ask about it and about when the pain began.'
                        },
                        {
                            icon: 'monitor_heart_svg',
                            title: 'Assessment',
                            info: 'Clinicians compare blood pressure and pulses between limbs and look for new weakness, confusion, fainting, or a cool, painful limb.'
                        },
                        {
                            icon: 'labs_svg',
                            title: 'Lab tests',
                            info: 'Tests show whether the kidneys, liver or gut are getting enough blood.'
                        },
                        {
                            icon: 'radiology_aorta',
                            title: 'Aortic imaging',
                            info: 'The first choice is a scan that is fast and available around the clock; others are alternatives in some situations.'
                        }
                    ]
                },
                {
                    type: 'reference',
                    text: [
                        'Isselbacher EM, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334–e482. https://doi.org/10.1161/CIR.0000000000001106',
                        'Deutsche Gesellschaft für Gefäßchirurgie und Gefäßmedizin. S2k-Leitlinie Typ-B-Aortendissektion (chapter 5). AWMF-Register 004-034. 2022. https://register.awmf.org/assets/guidelines/004-034l_S2k_Typ_B_Aortendissektion_2022-05.pdf'
                    ]
                }
            ]
        },
        {
            id: 's10',
            title: 'CTA Imaging',
            scrollMode: 'comparison',
            timelineLabel: 'Acute - CTA',
            className: 'evidence-section miriam-imaging-section',
            paragraphs: [],
            elements: [
                {
                    type: 'text',
                    text: 'Until the scan, nobody knows which type Miriam has, and Type A is a race against time: without surgery, about 1 to 2 in 100 people with Type A die per hour in the first two days. The first scan is therefore usually a CT, which takes minutes and is available around the clock. MRI shows the aorta as well but takes longer, so it is used later.'
                },
                {
                    type: 'text',
                    text: 'In a CT angiogram (CTA), a contrast agent injected into an arm vein makes the blood vessels visible on thin X-ray images. Clinicians follow the aorta, find the flap between the two channels, measure the aorta and check its branches. The red marking of Miriam\'s Type B dissection was added afterwards.'
                },
                {
                    type: 'image',
                    src: 'assets/story_images/miriam_cta.png',
                    alt: 'CTA image showing Miriam\'s Type B aortic dissection',
                    aspect: '3 / 4',
                    hotspots: [
                        {
                            x: '53%',
                            y: '15%',
                            title: 'Dissection flap',
                            text: 'The red line marks the flap in the aortic wall, where blood has entered the wall layers.'
                        },
                        {
                            x: '48%',
                            y: '42%',
                            title: 'End of dissection flap',
                            text: 'The highlighted widened region shows the altered aortic channel created by the dissection.'
                        }
                    ]
                },
                {
                    type: 'reference',
                    text: [
                        'Harris KM, Nienaber CA, Peterson MD, et al. Early Mortality in Type A Acute Aortic Dissection: Insights From the International Registry of Acute Aortic Dissection. JAMA Cardiology. 2022;7(10):1009–1015. https://doi.org/10.1001/jamacardio.2022.2718',
                        'Isselbacher EM, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334–e482. https://doi.org/10.1161/CIR.0000000000001106'
                    ]
                }
            ]
        },
        {
            id: 's11',
            studyMetric: 'flow_prog',
            title: 'What the Flow Reveals',
            scrollMode: 'sticky',
            timelineLabel: 'Flow simulation',
            className: 'flow-research-section miriam-flow-section',
            flowViews: {
                illustration: { timelineLabel: 'Flow animation' }
            },
            paragraphs: [],
            elements: [
                {
                    type: 'text',
                    text: 'Here, the simulated blood flow through both channels of Miriam\'s dissected aorta appears next to her aorta before the dissection. Watch how the tear changes the route of the blood. The flow was not measured: a computer simulation (CFD) calculated it from Miriam\'s CTA scan.',
                    // How the flow picture was made, per study version (js/modules/flowView.js).
                    infoPopup: {
                        title: 'simulated blood flow',
                        text: 'CFD (computational fluid dynamics) calculates the flow from the shape of Miriam\'s aorta in the CTA scan. It is not measured, not blood recorded in her body, and not a prediction of her outcome. Every simulation rests on assumptions; the vessel wall, for example, is treated as rigid.'
                    },
                    flowViews: {
                        particles: {
                            infoPopup: {
                                title: 'simulated blood flow',
                                text: 'CFD (computational fluid dynamics) calculates the flow from the shape of Miriam\'s aorta in the CTA scan. It is not measured, not blood recorded in her body, and not a prediction of her outcome. Every simulation rests on assumptions; the vessel wall, for example, is treated as rigid.'
                            }
                        },
                        illustration: {
                            text: 'Here, the animated drawing of the blood flow through both channels of Miriam\'s dissected aorta appears next to the drawing of her aorta before the dissection. Watch how the tear changes the route of the blood.',
                            infoPopup: {
                                title: 'animated drawing',
                                text: 'This flow is drawn, not calculated or measured. It is not a computer simulation, not blood recorded in Miriam\'s body and not a prediction of her outcome.'
                            }
                        }
                    }
                },
                {
                    type: 'modelPlaceholder',
                    id: 'flow-vis-subacute',
                    src: `${flowModelBase}dissection_lines_anim.glb`,
                    flowIllustration: {
                        // The arrows grow over the still drawing (js/modules/ui/flowArrows.js).
                        // Arrow 0 runs from the heart down the true channel; the branch
                        // arrows 1–3 and the two false-channel arrows 4–5 start when its
                        // head passes their start. The false-channel arrows move 25 %
                        // slower (speed 0.75 in flowArrows.js, the arrows named "langsam"
                        // in Figma) and lie above the see-through false channel.
                        src: 'assets/story_images/miriam_dissection_illustration.png',
                        arrows: {
                            ...miriamFlowArrows,
                            loopSeconds: FLOW_LOOP_SECONDS,
                            overlay: { src: 'assets/story_images/miriam_false_lumen_overlay.png', rect: [311, 187.65, 231, 529.7], opacity: 0.6 },
                            // Matches the line width of the healthy drawing, which is shown shrunk.
                            size: 1.4,
                            timing: [
                                {},
                                { after: 0, at: 'pass' },
                                { after: 0, at: 'pass' },
                                { after: 0, at: 'pass' },
                                { after: 0, at: 'pass' },
                                { after: 0, at: 'pass' }
                            ]
                        },
                        healthySrc: healthyIllustrationSrc,
                        healthyArrows: healthyIllustrationArrows,
                        // Position on screen, as fractions of the drawing's size (x right, y down).
                        shiftX: 0,
                        shiftY: -0.1,
                        healthyShiftX: 0,
                        healthyShiftY: 0,
                        // Miriam's aorta fills less of its drawing; the healthy one is
                        // shrunk so both appear at a similar size side by side.
                        healthyScale: 0.87,
                        healthyAlt: 'Illustration of blood flowing through Miriam\'s aorta before the dissection.',
                        alt: 'Illustration of an aortic dissection showing blood flow through the true and false channels.',
                        labels: miriamFlowIllustrationLabels,
                        healthyLabels: healthyIllustrationLabels
                    },
                    flowVariants: [
                        // Pathlines (compact grow/shrink export, js/modules/ui/flowLineReveal.js) and
                        // particles share framing, shift and speed, so switching keeps the aorta in place.
                        { view: 'lines', label: 'Pathlines', src: 'assets/models/flow/TBAD_pathlines_2cycles.glb', comparisonSrc: 'assets/models/flow/Healthy_pathlines_2cycles.glb', framingScale: 0.85, comparisonFramingScale: 0.8, rotationY: -1.5708, comparisonRotationY: -1.5708, shiftX: 0, shiftY: 0.1, comparisonShiftX: 0, comparisonShiftY: 0, animationFps: 20, animationSpeed: FLOW_SPEED, loopSeconds: LOOP_SECONDS },
                        { view: 'particles', label: 'Particle flow', src: 'assets/models/flow/TBAD_pulsed_particles_2cycles.glb', comparisonSrc: 'assets/models/flow/Healthy_pulsed_particles_2cycles.glb', framingScale: 0.85, comparisonFramingScale: 0.8, rotationY: -1.5708, comparisonRotationY: -1.5708, shiftX: 0, shiftY: 0.1, comparisonShiftX: 0, comparisonShiftY: 0, animationFps: 20, animationSpeed: FLOW_SPEED, loopSeconds: LOOP_SECONDS }
                    ],
                    modelMode: 'flow',
                    // All flow in the accent red (default flowColors); the "True lumen" and
                    // "False lumen" labels name the two channels.
                    labels: miriamFlowModelLabels,
                    healthyLabels: healthyModelLabels,
                    preload: true,
                    framingScale: 0.5,
                    animationFps: 20,
                    offsetX: 0,
                    offsetY: 0,
                    rotationHint: true,
                    alt: 'Animated particle paths representing flow through the aortic model',
                    eyebrow: '+1.5 months',
                    title: 'Flow-Vis - Subacute Phase'
                },
                {
                    type: 'text',
                    text: 'The blood still travels from the heart through the arch and down into the body, but after the tear it flows through two channels. Most of it stays in the true lumen; some enters the false lumen and circles there, unlike the orderly laminar flow of her aorta before the dissection. This swirling can change the forces on her weakened wall and matters for the treatment decisions that follow.'
                },
                // How the flow picture of each study version was made (js/modules/flowView.js).
                {
                    type: 'heading',
                    text: 'How this view was made'
                },
                {
                    type: 'text',
                    text: 'A follow-up CTA scan, taken about six weeks after the dissection, was turned into a 3D model of the inside of Miriam\'s aorta with both channels. For the CFD simulation, this space is divided into millions of tiny cells, and a computer calculates the speed and direction of the blood in each cell over several heartbeats. From starting points at the entrance of the aorta, this movement is followed step by step; each trail is a pathline, the route a tiny portion of blood would take.',
                    flowViews: {
                        particles: { text: 'A follow-up CTA scan, taken about six weeks after the dissection, was turned into a 3D model of the inside of Miriam\'s aorta with both channels. For the CFD simulation, this space is divided into millions of tiny cells, and a computer calculates the speed and direction of the blood in each cell over several heartbeats. Virtual particles released at the entrance of the aorta are carried along by this movement, frame by frame.' },
                        illustration: { text: 'A CTA scan of Miriam\'s aorta was turned into a 3D model. Its outline, with the flap that divides it into two channels, was traced by hand and simplified: the shape and the two channels are kept, fine details of the wall are left out. Her aorta before the dissection was drawn the same way.' }
                    }
                },
                {
                    type: 'text',
                    text: 'The lines grow with the heartbeat. All lines are red; the labels show the true and the false lumen, so you can follow how the blood splits at the tear. You can turn both models. What you see is a calculated picture, not a measurement.',
                    flowViews: {
                        particles: { text: 'Each dot is a marker, not a blood cell: where the dots crowd, speed up or circle, the calculated flow does the same. All dots are red; the labels show the true and the false lumen, so you can follow how the blood splits at the tear. You can turn both models. What you see is a calculated picture, not a measurement.' },
                        illustration: { text: 'The arrows were drawn by hand to show the main direction of the blood: up from the heart, around the arch and down into the body. One arrow follows the true channel; two slower arrows swirl below the tear and follow the false channel until both channels meet again. Placement, length and speed of the arrows are design choices, not measurements.' }
                    }
                }
            ]
        },
        {
            id: 's13',
            title: 'Current-risk decision spectrum',
            scrollMode: 'sequence',
            timelineLabel: 'Acute',
            className: 'miriam-treatment-infographic-section',
            paragraphs: [],
            elements: [
                {
                    type: 'text',
                    text: 'Miriam\'s treatment hinges on one question: is the dissection causing complications? The false channel can bulge, rupture or cut off the blood supply to organs. Without complications, she is treated in hospital with medicine and watched closely. With them, the team may repair the aorta, for example with TEVAR, a stent graft placed from inside the aorta to cover the main tear.',
                    infoPopup: {
                        title: 'TEVAR',
                        text: 'TEVAR means thoracic endovascular aortic repair: through an artery in the groin, doctors guide a fabric-covered metal stent graft to the chest aorta, where it lines the vessel and steers blood into the intended channel. It does not suit every anatomy or every person.'
                    }
                },
                {
                    type: 'treatmentDecision',
                    variant: 'decisionMap',
                    axisStart: 'Lower urgency',
                    axisEnd: 'Higher urgency',
                    items: [
                        {
                            icon: 'prescriptions',
                            label: 'Uncomplicated Type B',
                            treatment: 'Medical therapy',
                            info: 'Medicines lower heart rate and blood pressure to reduce the force on the damaged wall, with pain relief and close checks in hospital.'
                        },
                        {
                            icon: 'medical_services',
                            label: 'Complicated Type B',
                            treatment: 'Aortic treatment',
                            info: 'Complicated means reduced blood flow to an organ, an enlarging or leaking aorta, ongoing pain or blood pressure that cannot be controlled. With Marfan syndrome, the team weighs TEVAR against open surgery with particular care.'
                        }
                    ]
                },
                {
                    type: 'reference',
                    text: [
                        'Deutsche Gesellschaft für Gefäßchirurgie und Gefäßmedizin. S2k-Leitlinie Typ-B-Aortendissektion (treatment chapters). AWMF-Register 004-034. 2022. https://register.awmf.org/assets/guidelines/004-034l_S2k_Typ_B_Aortendissektion_2022-05.pdf',
                        'Isselbacher EM, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334–e482. https://doi.org/10.1161/CIR.0000000000001106'
                    ]
                }
            ]
        },
        {
            id: 's17',
            title: 'Prevention',
            scrollMode: 'sequence',
            timelineLabel: 'Long term',
            className: 'miriam-prevention-infographic-section',
            paragraphs: [],
            elements: [
                {
                    type: 'text',
                    text: 'After the emergency, Miriam\'s care shifts to protecting her aorta for life and finding changes early. Because Marfan syndrome is inherited, her family is part of this too.'
                },
                {
                    type: 'preventionTimeline',
                    items: [
                        {
                            eyebrow: 'Every day',
                            title: 'Blood‑pressure control',
                            info: 'The most important part of aftercare: daily medicine keeps blood pressure and heart rate low and reduces the force of each heartbeat on her weakened aorta.'
                        },
                        {
                            eyebrow: 'After the acute phase',
                            title: 'Rehabilitation',
                            info: 'A supervised program helps rebuild stamina and confidence step by step.'
                        },
                        {
                            eyebrow: 'In everyday life',
                            title: 'Movement',
                            icon: 'directions_walk',
                            info: 'Regular, relaxed walks keep Miriam fit. She avoids heavy lifting, pressing and sudden all-out effort, because they make blood pressure rise sharply.'
                        },
                        {
                            eyebrow: 'Long term',
                            title: 'Regular CT follow‑up',
                            info: 'CT scans check whether the aorta widens or the false lumen changes, commonly at about 1, 6 and 12 months, then yearly if stable.'
                        },
                        {
                            eyebrow: 'In the family',
                            title: 'Genetic risk',
                            info: 'Relatives may share the risk even if they feel well. Genetic counseling explains testing, and close relatives may be offered aortic imaging.'
                        }
                    ]
                },
                {
                    type: 'reference',
                    text: [
                        'Deutsche Gesellschaft für Gefäßchirurgie und Gefäßmedizin. S2k-Leitlinie Typ-B-Aortendissektion (follow-up and rehabilitation). AWMF-Register 004-034. 2022. https://register.awmf.org/assets/guidelines/004-034l_S2k_Typ_B_Aortendissektion_2022-05.pdf',
                        'Isselbacher EM, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334–e482. https://doi.org/10.1161/CIR.0000000000001106'
                    ]
                }
            ]
        }
    ]
};
