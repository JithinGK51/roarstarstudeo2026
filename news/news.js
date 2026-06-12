/* News Page Interactive Engine - Roarstar Studios */
document.addEventListener('DOMContentLoaded', () => {
    console.log('News Portal Initialized');

    // Instantiate dynamic Universe Background
    if (typeof UniverseBackground !== 'undefined') {
        new UniverseBackground();
    }

    // Article Detailed Database Registry
    const articleRegistry = {
        'academy-contention': {
            title: 'Mahavatar Narsimha Officially Contends for Academy Awards® 2026',
            meta: 'AWARDS & FESTIVALS • MAY 11, 2026',
            body: `
                <p>In a historic milestone for Indian animation, Roarstar Studio's epic cinematic masterpiece, <strong>Mahavatar Narsimha</strong>, has been officially entered for contention at the upcoming 98th Academy Awards® (2026). The film represents a giant leap forward in how spiritual legends and ancient history are presented to global audiences.</p>
                
                <p>Collaborating with some of the finest animation supervisors globally, Roarstar Studios has spent over three years handcrafting the visual language of the divine protector. Every scene, from the intricate golden pillars of Hiranyakashipu's ancient palace to the fiery manifestations of divine grace, was executed with high-end attention to architectural and physical reality.</p>
                
                <p class="quote-text">"Bringing Narsimha to the global screen wasn't just a technical exercise; it was a deep spiritual journey. We wanted the global audience to feel the thunderous power of the protector while keeping the divine aesthetic incredibly detailed, bright, and attractive." — Lead CGI Director, Roarstar Studios</p>
                
                <p>Critics and festival judges worldwide have praised the film's masterclass in compositing, character topology, and its cinematic use of lighting. Academy members are scheduled to screen the film throughout the autumn schedule, with nomination rounds commencing early next winter.</p>
                
                <h4>Key Technical Highlights:</h4>
                <ul>
                    <li>Over 850 complex VFX shots involving realistic fire, light, and energy simulations.</li>
                    <li>Highly detailed character mesh configurations consisting of over 8 million polygons each.</li>
                    <li>Custom atmospheric shaders configured to give a sacred, ancient feel to the environments.</li>
                </ul>
            `
        },
        'netflix-rights': {
            title: 'Roarstar Studio Partners with Netflix for Global Streaming Rights',
            meta: 'PRESS RELEASE • MAY 05, 2026',
            body: `
                <p>Roarstar Studios is thrilled to announce a ground-breaking global licensing agreement with Netflix, the world's leading entertainment service. Under this multi-year partnership, Netflix will serve as the exclusive global streaming partner for the upcoming slate of movies in the <strong>Mahavatar Cinematic Universe</strong>.</p>
                
                <p>The agreement covers worldwide streaming rights shortly after the theatrical releases, ensuring that millions of cinematic fans in over 190 countries can access these divine stories in high-definition HDR. The streaming platform will also host special documentary behind-the-scenes features highlighting our technical development pipelines.</p>
                
                <p class="quote-text">"Partnering with Netflix allows us to amplify our vision of sharing epic spiritual narratives on the grandest digital stage possible. We are proud to showcase our Indian talent and craftsmanship to the world." — CEO, Roarstar Studios</p>
                
                <p>The first title to premiere under this landmark partnership will be the highly anticipated <em>Mahavatar Narsimha</em>, followed by remastered high-fidelity editions of our earlier releases. Look forward to these releases on your dashboards starting mid-summer 2026.</p>
            `
        },
        'ue5-vfx': {
            title: 'Inside the VFX: How Unreal Engine 5 is Powering the Mahavatar Universe',
            meta: 'PRODUCTION BLOG • APRIL 28, 2026',
            body: `
                <p>At Roarstar Studios, our goal is to push the technical boundaries of what real-time animation can deliver. In this development log, we dive deep into how our technology team has integrated <strong>Unreal Engine 5</strong> directly into our movie production pipeline to create massive, rich mythological environments.</p>
                
                <p>By leveraging UE5's <strong>Lumen</strong> global illumination and <strong>Nanite</strong> virtualized geometry system, our artists can design vast ancient cities, sacred forests, and temples with unlimited polygon counts. Light bounces dynamically off gold-plated armor and carved stone shrines in real-time, giving our cinematographers instant feedback on-set.</p>
                
                <p class="quote-text">"The traditional rendering bottleneck is completely gone. Lumen allows us to paint shots with light just like on a live-action stage. We can iterate and perfect the divine radiance of our characters within seconds instead of waiting days for rendering nodes." — Technical Director, VFX Pipelines</p>
                
                <p>Our custom pipelines automatically translate standard high-resolution Maya assets and organic ZBrush sculpts straight into Unreal Engine assets. This real-time bridge has increased our production efficiency by over 40%, giving artists more time to focus on character performance and cinematic framing.</p>
            `
        },
        'krishna-iffi': {
            title: 'Mahavatar Krishna Wins "Best Animation" at IFFI 2024',
            meta: 'AWARDS & RECOGNITION • APRIL 15, 2026',
            body: `
                <p>In a stellar night at the International Film Festival of India (IFFI), Roarstar Studios' critically acclaimed epic, <strong>Mahavatar Krishna</strong>, took home the coveted Golden Peacock Award for <strong>Best Animation Film</strong>.</p>
                
                <p>The jury, consisting of renowned international filmmakers, praised the movie's unique fusion of classical Indian art aesthetics with cutting-edge digital styling. The portrayal of dynamic action sequences, expressive character performances, and divine atmospheres won unanimous praise.</p>
                
                <p class="quote-text">"Mahavatar Krishna sets a new high watermark for animation storytelling. It is a stunning visual feast that combines cultural roots with absolute global technical standard." — IFFI International Jury Statement</p>
                
                <p>This award marks our studio's fifth major international trophy this season, reflecting the industry's growing recognition of Roarstar Studios as a global leader in cinematic storytelling. We dedicate this win to our incredibly hard-working crew of artists, pipeline TDs, and coordinators!</p>
            `
        }
    };

    // --- Dynamic Modal Reader Logic ---
    const modal = document.getElementById('newsModal');
    const modalClose = document.getElementById('modalClose');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const triggerButtons = document.querySelectorAll('.btn-trigger-modal');

    // Elements inside modal
    const modalMeta = document.getElementById('modalMeta');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    const openModal = (articleId) => {
        const article = articleRegistry[articleId];
        if (!article) return;

        // Populate Content
        modalMeta.textContent = article.meta;
        modalTitle.textContent = article.title;
        modalBody.innerHTML = article.body;

        // Display Modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock main scrolling
    };

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Unlock main scrolling
    };

    // Attach click events to buttons
    triggerButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const articleId = btn.getAttribute('data-article-id');
            openModal(articleId);
        });
    });

    // Close triggers
    modalClose.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    // Escape key handling
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // --- Automatically open article from query parameter ---
    const urlParams = new URLSearchParams(window.location.search);
    const articleParam = urlParams.get('article');
    if (articleParam && articleRegistry[articleParam]) {
        setTimeout(() => {
            openModal(articleParam);
        }, 300);
    }

    // --- Dynamic Category Filtering Logic ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const newsItems = document.querySelectorAll('.news-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            newsItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                // Add transitional CSS inline styles
                item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'flex';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        // Double check that the tab is still active before hiding display completely
                        if (btn.classList.contains('active')) {
                            item.style.display = 'none';
                        }
                    }, 400);
                }
            });
        });
    });
});
