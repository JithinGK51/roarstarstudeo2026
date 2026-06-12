/* Careers Page Interactive Logic - Roarstar Studios */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Careers page logic initialized');

    // Instantiate dynamic Universe Background
    if (typeof UniverseBackground !== 'undefined') {
        new UniverseBackground();
    }

    // Job Detailed Content Registry
    const jobDetailsRegistry = {
        'vfx-compositing': {
            title: 'VFX COMPOSITING ARTIST',
            meta: 'CREATIVE  •  MUMBAI, INDIA  •  FULL-TIME',
            desc: 'Work on high-end VFX shots for feature films using Nuke and other industry-standard tools to bring divine legends to life.',
            responsibilities: [
                'Seamlessly blend 2D, 3D, and live-action elements together with high-fidelity precision.',
                'Maintain consistent color spaces, lighting, and shadow configurations across all shots.',
                'Collaborate closely with the VFX Director to fulfill artistic and cinematic vision.',
                'Perform complex rotoscoping, green screen extraction, matte paintings integration, and rig removal.',
                'Deliver high-quality outputs on strict deadlines under the supervision of Leads.'
            ],
            requirements: [
                '3+ years of professional experience as a Compositor in high-end feature films.',
                'Expert level knowledge of Foundry Nuke and pipeline integrations.',
                'A strong artistic eye for depth, lighting, and photorealistic integration.',
                'Excellent communication, detail orientation, and creative problem-solving skills.',
                'A positive attitude towards creative revisions and feedback.'
            ],
            emailSubject: 'Application for VFX Compositing Artist - Roarstar Studios'
        },
        'senior-storyboard': {
            title: 'SENIOR STORYBOARD ARTIST',
            meta: 'CREATIVE  •  HYDERABAD, INDIA  •  FULL-TIME',
            desc: 'Visualize epic action and spiritual sequences, helping shape our cinematic storytelling through compelling storyboard frames.',
            responsibilities: [
                'Translate screenplays and directors drafts into vivid visual sequences and panels.',
                'Establish dynamic camera angles, lens choices, pacing, and editorial flow.',
                'Collaborate with Directors to storyboard mythological wars, divine expressions, and dramatic peaks.',
                'Incorporate feedback and revise frames quickly to maintain production pacing.',
                'Assist in generating rough animatics and layout references for production departments.'
            ],
            requirements: [
                '5+ years of storyboard experience in feature films, cinematic series, or high-end animation.',
                'Exceptional illustration capabilities, with mastery over perspective, human anatomy, and lighting.',
                'Deep understanding of cinematic grammar, screen geography, and camera movement.',
                'Proficiency in Photoshop, Storyboard Pro, or similar modern tools.',
                'Ability to work independently and capture spiritual/divine themes in drawing.'
            ],
            emailSubject: 'Application for Senior Storyboard Artist - Roarstar Studios'
        },
        'pipeline-td': {
            title: 'PIPELINE TD',
            meta: 'TECHNOLOGY  •  BENGALURU, INDIA  •  FULL-TIME',
            desc: 'Design, develop, and maintain robust pipelines and custom scripts to empower our VFX, layout, and animation teams.',
            responsibilities: [
                'Develop and maintain internal APIs, plugins, and tools for Nuke, Maya, Houdini, and Unreal Engine.',
                'Optimize complex asset database integrations, publishing pipelines, and tracking databases.',
                'Provide direct, high-value technical support to artists and resolve critical software/pipeline issues.',
                'Collaborate with system admins and technology leads to improve local/cloud rendering structures.',
                'Establish clean, documented code and standards for ongoing technology developments.'
            ],
            requirements: [
                '4+ years of professional experience as a Pipeline Technical Director in VFX, Animation, or AAA Gaming.',
                'Advanced Python programming skills and GUI development using PySide/PyQt.',
                'Practical scripting knowledge for DCCs (Maya API, Nuke API, Houdini HOM).',
                'Experience integrating pipeline databases like ShotGrid (Shotgun) or Ftrack.',
                'Proficiency in Git, workflow automation, and collaborative dev pipelines.'
            ],
            emailSubject: 'Application for Pipeline TD - Roarstar Studios'
        },
        'production-coordinator': {
            title: 'PRODUCTION COORDINATOR',
            meta: 'PRODUCTION  •  MUMBAI, INDIA  •  FULL-TIME',
            desc: 'Coordinate schedules, shot updates, and reviews across departments to ensure timely and smooth film deliveries.',
            responsibilities: [
                'Track shot progression, asset status, and update tasks on management tools.',
                'Act as a clear communications bridge between artists, directors, and production managers.',
                'Organize and schedule daily review sessions, capturing and distributing concise creative notes.',
                'Monitor department milestones and assist in mitigating production bottle-necks.',
                'Help manage client reviews, assets deliveries, and internal scheduling sheets.'
            ],
            requirements: [
                '2+ years of production coordination experience in VFX, CGI films, or gaming.',
                'Outstanding organizational, documentation, and interpersonal communication skills.',
                'Proficiency with ShotGrid, MS Excel, and standard planning software.',
                'A highly proactive work ethic with the ability to manage stressful deliveries calmly.',
                'Basic knowledge of standard VFX and movie production terminology.'
            ],
            emailSubject: 'Application for Production Coordinator - Roarstar Studios'
        },
        'concept-artist': {
            title: 'CONCEPT ARTIST',
            meta: 'DESIGN  •  REMOTE  •  FULL-TIME',
            desc: 'Create gorgeous, spiritual, and high-fidelity concept art for ancient characters, divine armors, and monumental environments.',
            responsibilities: [
                'Research, sketch, and paint stunning keyframes, characters, and environments.',
                'Create high-fidelity mood boards, color keys, and lighting references.',
                'Work closely with 3D Assets Leads to ensure accurate 2D to 3D artistic translation.',
                'Iterate on ancient costumes, crown details, weapons, and temple environments based on script parameters.',
                'Fulfill strict visual quality guidelines rooted in cultural and historical references.'
            ],
            requirements: [
                '3+ years of professional experience in digital painting, concept art, or illustration for games/films.',
                'A brilliant portfolio showcasing mastery over composition, light, drapery, and anatomical figures.',
                'Deep interest and understanding of Indian mythology, armor, and spiritual iconography.',
                'High expertise in digital painting tools (Photoshop, Corel Painter) and basic 3D block-out (ZBrush, Blender).',
                'Ability to adapt to Roarstar\'s epic-divine house art style.'
            ],
            emailSubject: 'Application for Concept Artist - Roarstar Studios'
        },
        '3d-character-artist': {
            title: '3D CHARACTER ARTIST',
            meta: 'DESIGN  •  FARIDABAD, INDIA  •  FULL-TIME  •  2-5 YEARS',
            desc: 'Create high-fidelity, organic, and historical character sculpts to bring ancient warriors, divine avatars, and epic beings to life.',
            responsibilities: [
                'Create high-resolution digital character sculpts based on strict conceptual parameters.',
                'Develop optimal, clean, production-ready topology, UV layouts, and high-fidelity texture maps.',
                'Collaborate closely with rigging and animation teams to guarantee optimal anatomical deformation.',
                'Maintain absolute consistency in the epic mythological artistic look and quality standards.',
                'Integrate assets cleanly into the global project files and asset managers.'
            ],
            requirements: [
                '2-5 years of industry experience crafting 3D characters for AAA games, high-end CGI, or films.',
                'Expert mastery of software suites (ZBrush, Maya, Substance Painter, Photoshop).',
                'Extremely strong understanding of human and creature anatomy, drapery, armor plating, and historic gear.',
                'Proven ability to interpret 2D visual layout concept sheets with high accuracy.',
                'Excellent teamwork capabilities and a strong passion for mythological world-building.'
            ],
            emailSubject: 'Application for 3D Character Artist - Roarstar Studios'
        },
        'concept-artist-3d-fx': {
            title: 'CONCEPT ARTIST 3D GENERALIST - (FX)',
            meta: 'DESIGN  •  FARIDABAD, INDIA  •  FULL-TIME  •  2-5 YEARS',
            desc: 'Pioneer visual effects concepts and construct dynamic, physics-based simulations to establish the artistic language of divine and spiritual powers.',
            responsibilities: [
                'Develop cutting-edge FX simulations including celestial fires, cosmic energies, dust clouds, and magical light beams.',
                'Coordinate with directors to establish the look, color keys, and motion signatures of divine powers.',
                'Prototype concept layouts and particle fields inside Houdini and Unreal Engine.',
                'Light and render FX concept frames to serve as key visual targets for production departments.',
                'Ensure optimized layouts that fit seamlessly within rendering and compositing limitations.'
            ],
            requirements: [
                '2-5 years of VFX simulation, concept art, or generalist experience in movies, AAA gaming, or CGI.',
                'Advanced command over Houdini, Maya, and Niagara particle systems (Unreal Engine).',
                'Strong grasp of physics, fluid dynamics, motion curves, and atmospheric behavior.',
                'Solid artistic eye for timing, color scales, composition, and visual impact.',
                'Relevant portfolio showcasing epic-scale environment or dynamic FX simulations.'
            ],
            emailSubject: 'Application for Concept Artist 3D Generalist (FX) - Roarstar Studios'
        },
        'generalist-3d': {
            title: 'GENERALIST',
            meta: 'DESIGN  •  FARIDABAD, INDIA  •  FULL-TIME  •  2-5 YEARS',
            desc: 'Construct incredibly detailed 3D environment assets, modular architecture, and sacred landscapes representing ancient civilizations.',
            responsibilities: [
                'Model, texture, assemble, and light high-quality 3D assets, structural props, and dense environments.',
                'Collaborate with Directors of Photography and Layout Leads to build initial scene configurations.',
                'Establish modular ancient structures (monolithic temples, massive columns, fortress ruins) for fast scene assembly.',
                'Create high-resolution procedural textures and custom shader setups.',
                'Optimize assets to maintain fluid performance while delivering AAA-standard details.'
            ],
            requirements: [
                '2-5 years of professional 3D generalist asset building experience for feature films or AAA games.',
                'Proficiency across general 3D DCC tools (Maya, Blender, Substance Painter, Photoshop).',
                'Strong spatial understanding, scale appreciation, and architectural structural knowledge.',
                'Ability to handle both high-poly modeling and efficient low-poly asset creation.',
                'A portfolio showcasing historical/ancient environments or intricate physical sets.'
            ],
            emailSubject: 'Application for 3D Generalist - Roarstar Studios'
        },
        'lighting-artist': {
            title: 'LIGHTING ARTIST',
            meta: 'DESIGN  •  FARIDABAD, INDIA  •  FULL-TIME  •  2-5 YEARS',
            desc: 'Establish theatrical cinematic lighting, mood, color keys, and high-fidelity rendering to guide visual storytelling.',
            responsibilities: [
                'Set up elegant shot lighting to direct viewer focus, enhance dramatic tension, and unify composition.',
                'Ensure close synergy with the Compositing department to output clean, well-layered render layers.',
                'Troubleshoot render configs, shader setups, and optimize noise and render times.',
                'Maintain consistent lighting templates across sequences for high visual continuity.',
                'Translate lighting color keys and director directives into detailed renders.'
            ],
            requirements: [
                '2-5 years of experience lighting high-fidelity CGI or film sequences.',
                'High proficiency with standard lighting engines and packages (Maya, Arnold, Katana, Renderman).',
                'Excellent understanding of photography, exposure, color theory, light bounce, and atmosphere.',
                'Strong problem-solving capability regarding render setups, shading networks, and noise budgets.',
                'A striking portfolio displaying diverse moods, compositions, and lighting styles.'
            ],
            emailSubject: 'Application for Lighting Artist - Roarstar Studios'
        },
        'animator': {
            title: 'ANIMATOR',
            meta: 'CREATIVE  •  FARIDABAD, INDIA  •  FULL-TIME  •  2-5 YEARS',
            desc: 'Breathe life and dramatic weight into ancient creatures, divine manifestations, and human characters with stunning keyframe animation.',
            responsibilities: [
                'Develop highly expressive, realistic, and heavy-hitting animation for characters and mythological creatures.',
                'Collaborate with the Rigging team to optimize control rigs and capture physiological mechanics.',
                'Establish pacing, screen direction, and weight representation in choreographing martial arts battle sequences.',
                'Iterate on poses, performance, and keyframes following feedback from directors.',
                'Maintain high animation standards and strict continuity across adjacent camera cuts.'
            ],
            requirements: [
                '2-5 years of professional experience animating characters/creatures for films, games, or high-end cinema.',
                'Expert keyframe animation capabilities inside Maya or equivalent tools.',
                'Excellent comprehension of physics, body mechanics, balance, weight, and emotional posing.',
                'Ability to work from rough storyboards, layout sheets, or motion references.',
                'Outstanding teamwork, organization, and passion for martial arts or performance styling.'
            ],
            emailSubject: 'Application for Animator - Roarstar Studios'
        },
        'accountant': {
            title: 'ACCOUNTANT',
            meta: 'OPERATIONS  •  FARIDABAD, INDIA  •  FULL-TIME  •  5-10 YEARS',
            desc: 'Manage day-to-day studio finances, payroll systems, production budgets, vendor settlements, and tax filings.',
            responsibilities: [
                'Manage day-to-day studio accounting, bank reconciliations, and expense sheets.',
                'Execute monthly payroll processing, freelancer settlements, and department budget allocations.',
                'Oversee and file statutory compliances, including GST, TDS, and yearly corporate audits.',
                'Assist producers in tracking project budgets, cost-to-complete sheets, and resource planning.',
                'Prepare clean monthly financial status reports and balance sheets for management reviews.'
            ],
            requirements: [
                '5-10 years of strong financial accounting experience, preferably in film studios, agencies, or creative productions.',
                'Degree in Finance, Commerce, or relevant Chartered Accountancy background.',
                'Expert mastery of Tally ERP, MS Excel, and statutory compliance frameworks.',
                'High level of integrity, meticulous attention to detail, and numbers transparency.',
                'Excellent communication capabilities to coordinate with external banks, auditors, and management.'
            ],
            emailSubject: 'Application for Accountant - Roarstar Studios'
        }
    };

    // --- Interactive Job Category Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const jobCards = document.querySelectorAll('.job-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active to current
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            jobCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (category === 'all' || cardCategory === category) {
                    card.classList.remove('hide');
                    card.classList.add('show');
                } else {
                    card.classList.remove('show');
                    card.classList.add('hide');
                }
            });
        });
    });

    // --- Beautiful Interactive Modal ---
    const modal = document.getElementById('jobModal');
    const modalClose = document.getElementById('modalClose');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const viewDetailsButtons = document.querySelectorAll('.btn-view-details');

    // Elements inside modal to populate
    const modalMeta = document.getElementById('modalMeta');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalResponsibilities = document.getElementById('modalResponsibilities');
    const modalRequirements = document.getElementById('modalRequirements');
    const modalApplyBtn = document.getElementById('modalApplyBtn');

    const openModal = (jobId) => {
        const details = jobDetailsRegistry[jobId];
        if (!details) return;

        // Populate details
        modalMeta.textContent = details.meta;
        modalTitle.textContent = details.title;
        modalDesc.textContent = details.desc;

        // Clear previous lists
        modalResponsibilities.innerHTML = '';
        modalRequirements.innerHTML = '';

        // Add responsibilities
        details.responsibilities.forEach(resp => {
            const li = document.createElement('li');
            li.textContent = resp;
            modalResponsibilities.appendChild(li);
        });

        // Add requirements
        details.requirements.forEach(req => {
            const li = document.createElement('li');
            li.textContent = req;
            modalRequirements.appendChild(li);
        });

        // Configure Apply Email Link
        modalApplyBtn.setAttribute('href', `mailto:roarstartechnologies@gmail.com?subject=${encodeURIComponent(details.emailSubject)}&body=Dear Roarstar Studios Recruitment Team,%0D%0A%0D%0AI am excited to apply for the position of ${encodeURIComponent(details.title)}. Please find my resume and portfolio details attached.%0D%0A%0D%0ABest regards,`);

        // Show Modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    };

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Unlock background scroll
    };

    // Attach click events
    viewDetailsButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const jobId = btn.getAttribute('data-job-id');
            openModal(jobId);
        });
    });

    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
});
