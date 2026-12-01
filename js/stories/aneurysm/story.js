import { FLOW_LOOP_SECONDS, FLOW_SPEED, LOOP_SECONDS } from '../flowTiming.js';
import { healthyIllustrationArrows, healthyIllustrationLabels, healthyIllustrationSrc, healthyModelLabels } from '../healthyReferenceLabels.js';
import { alexFlowArrows } from './flowArrows.js';

const flowModelBase = 'assets/models/flow/optimized/';

// 3D anchors: [x, y, z] fractions of the vessel wall box, shared by the anatomy,
// pathline and particle exports of this aorta. Pick new ones with ?pickLabels.
const alexModelLabels = [
    { text: 'Aortic root', anchor: [0.198, 0.53, 0.47], side: 'left' },
    { text: 'Aortic arch', anchor: [0.599, 0.734, 0.76], side: 'left' },
    { text: 'Widened section (aneurysm)', anchor: [0.87, 0.657, 0.766], side: 'right' }
];

// Image anchors: [x, y] fractions of the anatomy illustration; the flow
// animation is the same drawing at a smaller size.
const alexIllustrationLabels = [
    { text: 'Aortic root', anchor: [0.375, 0.51], side: 'left' },
    { text: 'Aortic arch', anchor: [0.5, 0.327], side: 'left' },
    { text: 'Widened section (aneurysm)', anchor: [0.66, 0.41], side: 'right' }
];

// In the flow comparison the affected aorta labels only what the aneurysm changes;
// the reference aorta beside it names the regions.
const alexFlowFindings = ['Widened section (aneurysm)'];
const alexFlowModelLabels = alexModelLabels.filter((label) => alexFlowFindings.includes(label.text));
const alexFlowIllustrationLabels = alexIllustrationLabels.filter((label) => alexFlowFindings.includes(label.text));

export const aneurysmStory = {

    title: 'Aortic Aneurysm',
    nav: [
        { href: '#definition-statistics', label: 'Definition' },
        { href: '#anatomie', label: 'Anatomy' },
        { href: '#symptome', label: 'Symptoms' },
        { href: '#diagnose-procedure', label: 'Diagnosis' },
        { href: '#alex-flow-overview', label: 'Prognosis' },
        { href: '#behandlung', label: 'Treatment' },
        { href: '#praevention', label: 'Prevention' }
    ],
    sections: [
        {
            id: 'definition-statistics',
            title: 'Aortic Aneurysm in Numbers',
            className: 'aneurysm-burden-section',
            scrollMode: 'sequence',
            elements: [
                {
                    type: 'text',
                    text: 'Worldwide, more people now die with aortic aneurysm than in 1990: the left chart, “Deaths”, rises by 74%, from 88,353 to 153,927 in 2021, partly because populations grow and age. The right chart shows the standardized death rate, which fell by 27%, from 2.54 to 1.86 per 100,000 people: the individual risk of dying has gone down. The dotted lines to 2030 are projections, not measurements.',
                    infoPopup: {
                        title: 'standardized death rate',
                        text: 'Older people die more often than younger people, so an aging population has more deaths even if the disease has not become more dangerous. A standardized death rate removes this effect by counting deaths as if every year had the same age mix.'
                    }
                },
                {
                    type: 'aneurysmBurden',
                },
                {
                    type: 'reference',
                    text: 'Zhuo Y, et al. Global, regional, and national burden of aortic aneurysm disease and its attributable risk factor, 1990–2021: a systematic analysis for the Global Burden of Disease Study 2021. Internal and Emergency Medicine. 2025;20(7):2089–2101. https://doi.org/10.1007/s11739-025-04061-8'
                }
            ]
        },
        {
            id: 'anatomie',
            title: 'Alex\'s Aorta',
            className: 'model-section alex-aorta-model-section',
            scrollMode: 'sticky',
            inlineIllustration: {
                src: 'assets/story_images/alex_aneurysm_illustration.png',
                alt: 'Illustration of Alex’s aortic arch and descending aorta, with widening in the arch.',
                labels: alexIllustrationLabels
            },
            inlineModel: {
                url: `${flowModelBase}aneurysm_anatomy.glb`,
                label: 'Patient-specific aortic geometry of Alex',
                mode: 'flow',
                rotationY: 1.5708,
                framingScale: 0.72,
                legend: false,
                rotationHint: true,
                labels: alexModelLabels
            },
            elements: [
                {
                    type: 'text',
                    text: 'Alex has Marfan syndrome, an inherited weakness of the connective tissue that can also affect the aortic wall. His aorta has widened in the chest: a thoracic aortic aneurysm, a permanent bulge of the aorta. If the wall stretches too far, it can tear or burst.'
                },
                {
                    type: 'text',
                    text: 'With every heartbeat, blood flows from the heart into the aortic root, rises, curves through the aortic arch and flows down into the body. Alex\'s aneurysm sits where the arch turns downward.'
                },
                {
                    type: 'reference',
                    text: 'Wilson NM, et al. The Vascular Model Repository: A Public Resource of Medical Imaging Data and Blood Flow Simulation Results. Journal of Medical Devices. 2013;7(4):040923. https://doi.org/10.1115/1.4025983. Dataset 0021_H_AO_MFS, case 0129_0000: 3D geometry and clinical data (male, 18 years, 59 kg, 185.42 cm, heart rate 51/min, blood pressure 110/67 mmHg).'
                }
            ]
        },
        {
            id: 'alex-how-to-read-blood-flow',
            // Dwell time is sent to SoSci (js/modules/studyMetrics.js).
            studyMetric: 'flow_read',
            title: 'How to Read Blood Flow',
            scrollMode: 'sticky',
            className: 'model-section alex-flow-reading-section',
            inlineIllustration: {
                src: healthyIllustrationSrc,
                arrows: healthyIllustrationArrows,
                alt: 'Animated illustration of blood flowing through a reference aorta without dissection, from the heart through the arch and down the descending aorta.',
                labels: healthyIllustrationLabels
            },
            inlineModel: {
                url: 'assets/models/flow/Healthy_pathlines_2cycles.glb',
                label: 'Simulated blood flow through a reference aorta without dissection, shown as colored lines',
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
                        label: 'Simulated blood flow through a reference aorta without dissection, shown as moving particles',
                        framingScale: 0.92,
                        animationSpeed: FLOW_SPEED
                    }
                }
            },
            elements: [
                {
                    type: 'text',
                    text: 'To read the flow in Alex\'s aorta, first look at a reference aorta from another person with Marfan syndrome, scanned before a dissection. It is not perfectly healthy, but its shape is close to the usual one.'
                },
                {
                    type: 'text',
                    text: 'Here, blood moves as one orderly stream from the heart through the arch and down into the body. This is called laminar flow, the baseline for Alex\'s aorta later on.',
                    infoPopup: {
                        title: 'laminar flow',
                        text: 'In laminar flow, blood moves in layers that slide past each other, fastest in the middle and slower near the wall, with hardly any swirling.'
                    }
                },
                {
                    type: 'text',
                    text: 'Flow also matters for blood clots. Virchow\'s triad names three conditions that make a clot more likely: slow or disturbed flow, a damaged vessel wall, and blood that clots easily. In orderly flow, clots rarely form; where flow slows down or swirls, the first condition is met.',
                    infoPopup: {
                        title: 'Virchow\'s triad',
                        text: 'Virchow\'s triad names three conditions that favour a blood clot: slow or disturbed flow, an injured vessel wall, and blood that clots easily. Usually several act together. It is named after the pathologist Rudolf Virchow.'
                    }
                },
                {
                    type: 'reference',
                    text: [
                        'Bäumler K, Rolf-Pissarczyk M, Schussnig R, Fries TP, Mistelbauer G, Pfaller MR. 0246_H_AO_AOD (Version 1). Stanford Digital Repository. 2025. https://doi.org/10.25740/nj140cs3237. Pre-dissection aortic geometry, used here as the reference aorta.',
                        'Wilson NM, et al. The Vascular Model Repository: A Public Resource of Medical Imaging Data and Blood Flow Simulation Results. Journal of Medical Devices. 2013;7(4):040923. https://doi.org/10.1115/1.4025983',
                        'Bagot CN, Arya R. Virchow and his triad: a question of attribution. British Journal of Haematology. 2008;143(2):180–190. https://doi.org/10.1111/j.1365-2141.2008.07323.x'
                    ]
                }
            ]
        },
        {
            id: 'symptome',
            title: 'Long Without Warning Signs',
            className: 'alex-symptoms-section',
            scrollMode: 'sequence',
            elements: [
                {
                    type: 'text',
                    text: 'Alex feels well, and that is what makes a thoracic aortic aneurysm hard to catch: about 95% of people have no warning signs before a sudden serious event. Waiting for symptoms is therefore not an option for Alex.'
                },
                {
                    type: 'symptomBars',
                    subtitle: 'Thoracic aortic aneurysm',
                    items: [
                        {
                            icon: 'block',
                            label: 'No symptoms',
                            value: 95,
                            info: 'Without symptoms, an aneurysm is often found by chance or, like Alex\'s, through planned checks.'
                        },
                        {
                            icon: 'sick',
                            label: 'Symptoms before acute event',
                            value: 5,
                            info: 'If the widened vessel presses on nearby organs, it may cause chest or back pain, hoarseness, trouble swallowing or shortness of breath.'
                        }
                    ]
                },
                {
                    type: 'reference',
                    text: [
                        'Faiza Z, Sharman T. Thoracic Aorta Aneurysm. StatPearls. 2023 (updated May 1, 2023). https://www.ncbi.nlm.nih.gov/books/NBK554567/',
                        'Cikach F, et al. Thoracic aortic aneurysm: How to counsel, when to refer. Cleveland Clinic Journal of Medicine. 2018;85(6):481–492. https://doi.org/10.3949/ccjm.85a.17039'
                    ]
                }
            ]
        },
        {
            id: 'diagnose-procedure',
            title: 'Surveillance Diagnosis',
            className: 'alex-diagnosis-infographic-section',
            scrollMode: 'sequence',
            elements: [
                {
                    type: 'text',
                    text: 'Because of his Marfan syndrome, Alex\'s aorta is checked regularly, even when he feels well. Each visit measures the aortic root and ascending aorta and checks the aortic valve; the change over time matters as much as any single value.',
                    infoPopup: {
                        title: 'aortic valve',
                        text: 'The aortic valve is a one-way door between the heart\'s main pumping chamber and the aorta: it lets blood out and stops it from flowing back.'
                    }
                },
                {
                    type: 'diagnosticPath',
                    items: [
                        {
                            icon: 'genetics_svg',
                            title: 'Marfan risk',
                            info: 'Marfan syndrome affects fibrillin-1, a protein that makes connective tissue strong, so the aortic wall stretches more easily, especially at the root.'
                        },
                        {
                            icon: 'event_available_svg',
                            title: 'Surveillance',
                            info: 'Guidelines recommend imaging at diagnosis, again after about six months, then at regular intervals, more often if the aorta grows.'
                        },
                        {
                            icon: 'radiology_aorta',
                            title: 'Imaging',
                            info: 'Some techniques measure the aortic root and valve near the heart; others show the whole aorta.'
                        },
                        {
                            icon: 'compare_svg',
                            title: 'Aortic review',
                            info: 'Measurements are compared with earlier scans and with Alex\'s body size, because a taller person can have a larger normal aorta.'
                        }
                    ]
                },
                {
                    type: 'reference',
                    text: [
                        'Isselbacher EM, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334–e482. https://doi.org/10.1161/CIR.0000000000001106',
                        'RadiologyInfo.org. CT Angiography (CTA). Radiological Society of North America; American College of Radiology. https://www.radiologyinfo.org/en/info/angioct'
                    ]
                }
            ]
        },
        {
            id: 'diagnose-bildgebung',
            title: 'CTA Imaging',
            className: 'evidence-section alex-imaging-section',
            scrollMode: 'sequence',
            elements: [
                {
                    type: 'text',
                    text: 'To see his whole aorta, Alex gets a CT angiogram (CTA): a contrast agent injected into an arm vein makes the blood vessels stand out on a fast series of X-ray images, so the team can trace the aorta and measure its diameter. The red color was added afterwards.'
                },
                {
                    type: 'image',
                    src: 'assets/story_images/alex_cta_sagittal.png',
                    alt: 'Sagittal CTA image of Alex\'s chest with the thoracic aorta highlighted in red',
                    aspect: '1 / 1',
                    hotspot: {
                        x: '52%',
                        y: '30%',
                        title: 'Thoracic aortic aneurysm',
                        text: 'The diameter is measured at right angles to the course of the vessel, so that a curved section is not measured too wide.'
                    }
                }
            ]
        },
        {
            id: 'alex-flow-overview',
            studyMetric: 'flow_prog',
            title: 'Flow in Alex\'s Aorta',
            className: 'flow-research-section alex-flow-section',
            scrollMode: 'sticky',
            elements: [
                {
                    type: 'text',
                    text: 'Here, the simulated blood flow through Alex\'s aorta appears next to the reference aorta. Watch how speed and direction change where his aorta widens. The flow was not measured: a computer simulation (CFD) calculated it from Alex\'s CTA scan.',
                    // How the flow picture was made, per study version (js/modules/flowView.js).
                    infoPopup: {
                        title: 'simulated blood flow',
                        text: 'CFD (computational fluid dynamics) calculates the flow from the shape of Alex\'s aorta in the CTA scan. It is not measured, not blood recorded in his body, and not a prediction of his outcome. Every simulation rests on assumptions; the vessel wall, for example, is treated as rigid.'
                    },
                    flowViews: {
                        particles: {
                            infoPopup: {
                                title: 'simulated blood flow',
                                text: 'CFD (computational fluid dynamics) calculates the flow from the shape of Alex\'s aorta in the CTA scan. It is not measured, not blood recorded in his body, and not a prediction of his outcome. Every simulation rests on assumptions; the vessel wall, for example, is treated as rigid.'
                            }
                        },
                        illustration: {
                            text: 'Here, the animated drawing of the blood flow through Alex\'s aorta appears next to the drawing of the reference aorta. Watch how the direction changes where his aorta widens.',
                            infoPopup: {
                                title: 'animated drawing',
                                text: 'This flow is drawn, not calculated or measured. It is not a computer simulation, not blood recorded in Alex\'s body and not a prediction of his outcome.'
                            }
                        }
                    }
                },
                {
                    type: 'modelPlaceholder',
                    id: 'alex-flow-overview-model',
                    src: 'assets/models/flow/Aneurism_pathlines_2cycles.glb',
                    flowIllustration: {
                        // The arrows grow over the still drawing (js/modules/ui/flowArrows.js).
                        src: 'assets/story_images/alex_aneurysm_illustration.png',
                        // Arrow 0 runs from the heart along the outer wall and down the
                        // body; arrows 1–2 pass through the widened section. Only arrow 2,
                        // the swirl ("langsam_2" in Figma), moves 25 % slower (speed 0.75
                        // in flowArrows.js). Arrows 1–2 and the branch arrows 3–5 start
                        // when the head of arrow 0 passes their start.
                        arrows: {
                            ...alexFlowArrows,
                            loopSeconds: FLOW_LOOP_SECONDS,
                            // The drawing is shown smaller than the healthy one, so its arrows are thickened.
                            size: 2.1,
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
                        shiftY: 0,
                        healthyShiftX: 0,
                        healthyShiftY: 0.1,
                        healthyAlt: 'Illustration of blood flowing through a reference aorta without dissection.',
                        alt: 'Illustration of the aorta showing blood flow through the arch and descending vessel.',
                        labels: alexFlowIllustrationLabels,
                        healthyLabels: healthyIllustrationLabels
                    },
                    flowVariants: [
                        { view: 'lines', label: 'Pathlines', src: 'assets/models/flow/Aneurism_pathlines_2cycles.glb', comparisonSrc: 'assets/models/flow/Healthy_pathlines_2cycles.glb', framingScale: 0.56, comparisonFramingScale: 0.8, rotationY: 1.5708, comparisonRotationY: -1.5708, shiftX: 0, shiftY: 0.04, comparisonShiftX: 0, comparisonShiftY: 0, animationFps: 20, animationSpeed: FLOW_SPEED, loopSeconds: LOOP_SECONDS },
                        { view: 'particles', label: 'Particle flow', src: 'assets/models/flow/Aneurism_pulsed_particles_2cycles.glb', comparisonSrc: 'assets/models/flow/Healthy_pulsed_particles_2cycles.glb', framingScale: 0.56, comparisonFramingScale: 0.8, rotationY: 1.5708, comparisonRotationY: -1.5708, shiftX: 0, shiftY: 0.04, comparisonShiftX: 0, comparisonShiftY: 0, animationFps: 20, animationSpeed: FLOW_SPEED, loopSeconds: LOOP_SECONDS }
                    ],
                    modelMode: 'flow',
                    // All flow in the accent red (default flowColors).
                    labels: alexFlowModelLabels,
                    healthyLabels: healthyModelLabels,
                    preload: true,
                    animationFps: 20,
                    framingScale: 0.29,
                    alt: 'Animated pathlines representing simulated blood flow through Alex\'s Marfan-associated aneurysm model',
                    eyebrow: 'Patient-specific simulation',
                    title: 'Flow-Vis - Overall Flow',
                    rotationHint: true
                },
                {
                    type: 'text',
                    text: 'The difference lies in the widened section: most blood still passes quickly through the middle, while slower blood at the edge of the bulge swirls in a vortex, unlike the orderly laminar flow of the reference aorta. Alex\'s weakened wall meets this flow with every heartbeat.'
                },
                // How the flow picture of each study version was made (js/modules/flowView.js).
                {
                    type: 'heading',
                    text: 'How this view was made'
                },
                {
                    type: 'text',
                    text: 'The CTA scan was turned into a 3D model of the inside of Alex\'s aorta. For the CFD simulation, this space is divided into millions of tiny cells, and a computer calculates the speed and direction of the blood in each cell over several heartbeats. From starting points at the entrance of the aorta, this movement is followed step by step; each trail is a pathline, the route a tiny portion of blood would take.',
                    flowViews: {
                        particles: { text: 'The CTA scan was turned into a 3D model of the inside of Alex\'s aorta. For the CFD simulation, this space is divided into millions of tiny cells, and a computer calculates the speed and direction of the blood in each cell over several heartbeats. Virtual particles released at the entrance of the aorta are carried along by this movement, frame by frame.' },
                        illustration: { text: 'The CTA scan was turned into a 3D model of Alex\'s aorta. Its outline was traced by hand and simplified: the shape and the widened section are kept, fine details of the wall are left out. The reference aorta was drawn the same way.' }
                    }
                },
                {
                    type: 'text',
                    text: 'The lines grow with the heartbeat. All lines are red; watch how they bend and circle in the widened section. You can turn both models. What you see is a calculated picture, not a measurement.',
                    flowViews: {
                        particles: { text: 'Each dot is a marker, not a blood cell: where the dots crowd, speed up or circle, the calculated flow does the same. All dots are red; watch how they slow down and circle in the widened section. You can turn both models. What you see is a calculated picture, not a measurement.' },
                        illustration: { text: 'The arrows were drawn by hand to show the main direction of the blood: up from the heart, around the arch and down into the body. In the widened section, one slower arrow loops to show a swirl. Placement, length and speed of the arrows are design choices, not measurements.' }
                    }
                }
            ]
        },
        {
            id: 'behandlung',
            title: 'Current-risk decision spectrum',
            className: 'alex-treatment-infographic-section',
            scrollMode: 'sequence',
            elements: [
                {
                    type: 'text',
                    text: 'For Alex, treatment is a decision revisited with every scan. While his aorta stays stable, careful watching is the treatment. If it grows faster, or reaches a size where the risk of a tear outweighs the risk of surgery, the team recommends repair. Growth, body size, family history, valve findings and overall health are weighed together.'
                },
                {
                    type: 'treatmentDecision',
                    variant: 'decisionMap',
                    axisStart: 'Lower urgency',
                    axisEnd: 'Higher urgency',
                    items: [
                        {
                            icon: 'circle_circle',
                            label: 'Stable diameter and growth',
                            treatment: 'Continue monitoring',
                            info: 'The follow-up interval is set individually and becomes shorter as soon as a scan shows growth.'
                        },
                        {
                            icon: 'expand',
                            label: 'Faster growth or added risk',
                            treatment: 'Appointment at an aortic center',
                            info: 'Specialists experienced in inherited aortic disease confirm the measurements and discuss the options; a referral does not mean surgery is automatic.'
                        },
                        {
                            icon: 'surgical',
                            label: 'Point at which treatment is recommended',
                            treatment: 'Aortic repair',
                            info: 'For Marfan syndrome, guidelines recommend surgery when the aortic root reaches 5.0 cm, or from 4.5 cm with specific high-risk features. Surgeons replace the enlarged root and sometimes the ascending aorta; in selected patients the aortic valve can be preserved, in others it is repaired or replaced.'
                        }
                    ]
                },
                {
                    type: 'reference',
                    text: 'Isselbacher EM, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334–e482. https://doi.org/10.1161/CIR.0000000000001106'
                }
            ]
        },
        {
            id: 'praevention',
            title: 'Reducing Risk Over Time',
            className: 'aneurysm-risk-section alex-prevention-infographic-section',
            scrollMode: 'sequence',
            elements: [
                {
                    type: 'text',
                    text: 'Alex cannot prevent Marfan syndrome, but he can reduce the stress on his aortic wall and make sure that changes are found early.'
                },
                {
                    type: 'preventionTimeline',
                    items: [
                        {
                            eyebrow: 'Every day',
                            title: 'Blood pressure',
                            info: 'Keeping blood pressure controlled reduces stress on the aortic wall.'
                        },
                        {
                            eyebrow: 'With the care team',
                            title: 'Medication',
                            info: 'Medication may be used to manage blood pressure and reduce strain on the aorta.'
                        },
                        {
                            eyebrow: 'In everyday life',
                            title: 'Movement',
                            icon: 'directions_walk',
                            info: 'Regular, relaxed walks keep Alex fit. He avoids heavy lifting, pressing and sudden all-out effort, because they make blood pressure rise sharply.'
                        },
                        {
                            eyebrow: 'Long term',
                            title: 'Regular imaging',
                            info: 'Follow-up imaging tracks the size and shape of the aorta over time.'
                        },
                        {
                            eyebrow: 'In the family',
                            title: 'Genetic risk',
                            info: 'Genetic counseling and family assessment can help determine who may benefit from follow-up.'
                        }
                    ]
                },
                {
                    type: 'reference',
                    text: 'Isselbacher EM, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334–e482. https://doi.org/10.1161/CIR.0000000000001106'
                }
            ]
        }
    ]
};
