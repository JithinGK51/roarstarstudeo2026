// Active Link State Manager Helper
const updateLinkActiveState = (link, isActive) => {
    if (isActive) {
        link.classList.add('active');
        if (!link.querySelector('.link-glow')) {
            const glow = document.createElement('div');
            glow.className = 'link-glow';
            link.appendChild(glow);
        }
    } else {
        link.classList.remove('active');
        const existingLotus = link.querySelector('.lotus-icon');
        const existingGlow = link.querySelector('.link-glow');
        if (existingLotus) existingLotus.remove();
        if (existingGlow) existingGlow.remove();
    }
};

// Component Loader Helper
const loadComponent = async (placeholderId, componentPath) => {
    const placeholder = document.getElementById(placeholderId);
    if (!placeholder) return;

    try {
        // Automatically calculate directory depth for relative paths
        const pathname = window.location.pathname.toLowerCase();
        const subfolders = ['/about', '/universe', '/contact', '/careers', '/movies', '/news', '/persons', '/characters'];
        const isInSubfolder = subfolders.some(folder => pathname.includes(folder + '/') || pathname.endsWith(folder));
        const prefix = isInSubfolder ? '../' : '';

        const finalPath = `${prefix}${componentPath}`;

        // Securely forward search parameters (like serverWindowId) to the fetch request
        const currentSearch = window.location.search;
        const finalPathWithParams = currentSearch ? `${finalPath}${currentSearch}` : finalPath;

        const response = await fetch(finalPathWithParams);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        let html = await response.text();

        // Fix links inside subfolders dynamically based on depth
        if (isInSubfolder) {
            html = html.replace(/href="index\.html"/g, `href="${prefix}index.html"`);
            html = html.replace(/href="about\/index\.html"/g, `href="${prefix}about/index.html"`);
            html = html.replace(/href="Universe\/index\.html"/g, `href="${prefix}Universe/index.html"`);
            html = html.replace(/href="contact\/contact\.html"/g, `href="${prefix}contact/contact.html"`);
            html = html.replace(/href="Careers\/index\.html"/g, `href="${prefix}Careers/index.html"`);
            html = html.replace(/href="Movies\/index\.html"/g, `href="${prefix}Movies/index.html"`);
            html = html.replace(/href="news\/index\.html"/g, `href="${prefix}news/index.html"`);
            html = html.replace(/href="Characters\/index\.html"/g, `href="${prefix}Characters/index.html"`);
            html = html.replace(/src="components\/sign\.png"/g, `src="${prefix}components/sign.png"`);
            html = html.replace(/src="components\/menu-icon\.png"/g, `src="${prefix}components/menu-icon.png"`);
            html = html.replace(/src="components\/krishna-logo\.png"/g, `src="${prefix}components/krishna-logo.png"`);
            html = html.replace(/src="components\/krishna-nav\.png"/g, `src="${prefix}components/krishna-nav.png"`);
            html = html.replace(/src="components\/lotus-icon\.png"/g, `src="${prefix}components/lotus-icon.png"`);
            html = html.replace(/src="components\/corner-flourish\.png"/g, `src="${prefix}components/corner-flourish.png"`);
            html = html.replace(/src="(?!\.\.\/)(components\/[^\"]+)"/g, `src="${prefix}$1"`);
            html = html.replace(/src="(?!\.\.\/)(footer\/[^\"]+)"/g, `src="${prefix}$1"`);
            html = html.replace(/href="(?!\.\.\/|https?:\/\/|#|mailto:)(footer\/[^\"]+)"/g, `href="${prefix}$1"`);
        }

        placeholder.innerHTML = html;

        // Securely forward container window parameters to all loaded navigation links
        if (currentSearch) {
            const anchors = placeholder.querySelectorAll('a');
            anchors.forEach(a => {
                const href = a.getAttribute('href');
                if (href && !href.startsWith('#') && !href.startsWith('javascript:')) {
                    // Split path and hash to inject parameter correctly
                    const [urlPath, hash] = href.split('#');
                    const separator = urlPath.includes('?') ? '&' : '?';
                    a.setAttribute('href', `${urlPath}${separator}${currentSearch.substring(1)}${hash ? '#' + hash : ''}`);
                }
            });
        }

        // Highlight active link and add lotus icon dynamically
        const links = placeholder.querySelectorAll('.nav-link');
        links.forEach(link => {
            const href = link.getAttribute('href');
            if (!href || href === '#' || href.startsWith('javascript:')) {
                updateLinkActiveState(link, false);
                return;
            }

            // Normalize pathnames for matching active class
            const linkPath = link.pathname;
            const currentPath = window.location.pathname;
            const norm = p => p.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
            const isCurrent = norm(currentPath) === norm(linkPath);

            updateLinkActiveState(link, isCurrent);
        });

    } catch (error) {
        console.error(`Error loading component (${componentPath}):`, error);
    }
};

// Load components
async function initNavbar() {
    await loadComponent('navbar-placeholder', 'components/navbar.html');

    const navbarPlaceholder = document.getElementById('navbar-placeholder');
    if (!navbarPlaceholder) return;

    // Toggle scrolled class on navbar for subtle backdrop styling
    const navbar = navbarPlaceholder.querySelector('.navbar');
    if (navbar) {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        const bootNavbarTheme = () => {
            if (typeof window.initDynamicNavbarTheme === 'function') {
                window.initDynamicNavbarTheme(navbar);
            }
        };

        if (typeof window.initDynamicNavbarTheme === 'function') {
            bootNavbarTheme();
        } else {
            const themeScript = document.createElement('script');
            themeScript.src = (() => {
                const pathname = window.location.pathname.toLowerCase();
                const subfolders = ['/about', '/universe', '/contact', '/careers', '/movies', '/news', '/persons', '/characters'];
                const inSub = subfolders.some((f) => pathname.includes(f + '/') || pathname.endsWith(f));
                return `${inSub ? '../' : ''}components/navbar-theme.js`;
            })();
            themeScript.onload = bootNavbarTheme;
            document.head.appendChild(themeScript);
        }
    }

    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileMenu.classList.toggle('open');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                mobileMenu.classList.remove('open');
            }
        });
    }
}

// Global initialization
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lenis Smooth Scroll
    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Buttery smooth easeOutExpo
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1.0,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        window.lenis = lenis;
    }

    initNavbar();
    loadComponent('footer-placeholder', `footer/footer.html?v=${Date.now()}`);


    const hero = document.getElementById('hero');
    const layers = document.querySelectorAll('.layer');
    const petalsContainer = document.getElementById('petals-container');

    // Illusion Scroll Effect (Parallax, Zoom & Fade out on Scroll for home page hero)
    if (hero) {
        const heroImage = hero.querySelector('.hero-image');
        if (heroImage) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                // Parallax translation downward + gentle scale up + gradual fade out
                heroImage.style.transform = `translateY(${scrolled * 0.38}px) scale(${1 + scrolled * 0.00025})`;
                heroImage.style.opacity = `${Math.max(0, 1 - scrolled * 0.0016)}`;
            }, { passive: true });
        }
    }

    // Petal Rain Effect (home page only)
    if (petalsContainer) {
        const pathSegments = window.location.pathname.split('/');
        const isInSubfolder = pathSegments.some(segment =>
            ['about', 'universe', 'contact', 'careers', 'movies', 'news', 'persons', 'characters'].includes(segment.toLowerCase())
        );
        const assetPath = isInSubfolder ? '../assect/' : 'assect/';

        function createPetal() {
            const petal = document.createElement('div');
            petal.classList.add('petal');

            const img = document.createElement('img');
            const weightedImages = [
                `${assetPath}flower.png`, `${assetPath}flower.png`, `${assetPath}flower.png`,
                `${assetPath}punk1.png`,
                `${assetPath}punk2.png`
            ];
            const randomImg = weightedImages[Math.floor(Math.random() * weightedImages.length)];
            img.src = randomImg;
            petal.appendChild(img);

            const startLeft = Math.random() * window.innerWidth;
            const depth = Math.random();
            let baseSize = randomImg.includes('flower.png') ? 15 : 25;
            let size = (baseSize + Math.random() * 10) * (0.5 + depth);
            const duration = (Math.random() * 5 + 10) / (0.5 + depth);
            const delay = Math.random() * 10;
            const opacity = (Math.random() * 0.5 + 0.3) * (0.5 + depth);
            const blur = (1 - depth) * 2;

            petal.style.left = `${startLeft}px`;
            petal.style.width = `${size}px`;
            petal.style.opacity = opacity;
            petal.style.filter = `blur(${blur}px)`;
            petal.style.zIndex = Math.floor(depth * 10);
            petal.style.animationDuration = `${duration}s`;
            petal.style.animationDelay = `-${delay}s`;

            petalsContainer.appendChild(petal);
            setTimeout(() => petal.remove(), duration * 1000);
        }

        for (let i = 0; i < 30; i++) {
            setTimeout(createPetal, i * 300);
        }
        setInterval(createPetal, 600);
    }


    // Title Entrance Animation
    const title = document.getElementById('main-title');
    if (title) {
        title.style.opacity = '0';
        title.style.transform = 'translateY(30px)';

        setTimeout(() => {
            title.style.transition = 'all 1.5s cubic-bezier(0.2, 0.8, 0.2, 1)';
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }, 500);
    }

    // General Unified Scroll Reveal Observer
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    const scrollSections = document.querySelectorAll('.scroll-section');
    scrollSections.forEach(section => {
        scrollObserver.observe(section);
    });

    // --- 3D Deck Carousel Logic ---
    const deckCards = document.querySelectorAll('#universeTrack .deck-card');
    const deckPrevBtn = document.getElementById('universePrev');
    const deckNextBtn = document.getElementById('universeNext');
    const deckMovieYear = document.getElementById('universeMovieYear');
    const deckMovieTitle = document.getElementById('universeMovieTitle');
    const deckDots = document.querySelectorAll('#universeDots .dot');

    let deckIndex = 1; // start with the active card (index 1 is middle card)

    function updateDeckCarousel() {
        if (!deckCards.length) return;

        deckCards.forEach((card, idx) => {
            // Remove existing card positioning classes
            card.classList.remove('left-card', 'active-card', 'right-card');

            // Assign positions based on current deckIndex
            if (idx === deckIndex) {
                card.classList.add('active-card');

                // Update meta info
                if (deckMovieYear) deckMovieYear.textContent = card.dataset.year;
                if (deckMovieTitle) deckMovieTitle.textContent = card.dataset.title;
            } else if (idx === (deckIndex - 1 + deckCards.length) % deckCards.length) {
                card.classList.add('left-card');
            } else {
                card.classList.add('right-card');
            }
        });

        // Update dots
        if (deckDots.length) {
            deckDots.forEach((dot, dotIdx) => {
                if (dotIdx === deckIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
    }

    if (deckPrevBtn && deckNextBtn) {
        deckPrevBtn.addEventListener('click', () => {
            deckIndex = (deckIndex - 1 + deckCards.length) % deckCards.length;
            updateDeckCarousel();
        });

        deckNextBtn.addEventListener('click', () => {
            deckIndex = (deckIndex + 1) % deckCards.length;
            updateDeckCarousel();
        });
    }

    deckCards.forEach((card, idx) => {
        card.addEventListener('click', () => {
            deckIndex = idx;
            updateDeckCarousel();
        });
    });

    if (deckDots.length) {
        deckDots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                deckIndex = idx;
                updateDeckCarousel();
            });
        });
    }

    // --- Divine Bubbles Animation ---
    const bubblesContainer = document.getElementById('bubblesContainer');

    function createBubble() {
        if (!bubblesContainer) return;

        const bubble = document.createElement('div');
        bubble.classList.add('bubble');

        // Random size
        const size = Math.random() * 15 + 5;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;

        // Random direction and distance
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 400 + 100;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        // Random scale and duration
        const scale = Math.random() * 2 + 1;
        const duration = Math.random() * 3 + 2;

        bubble.style.setProperty('--tx', `${tx}px`);
        bubble.style.setProperty('--ty', `${ty}px`);
        bubble.style.setProperty('--s', scale);

        bubble.style.animationDuration = `${duration}s`;

        bubblesContainer.appendChild(bubble);

        setTimeout(() => {
            bubble.remove();
        }, duration * 1000);
    }

    // Create bubbles periodically
    setInterval(createBubble, 300);

    // Initialize carousel
    updateDeckCarousel();



    // Load scrolling verses for the right side from hero2.json and type them line by line
    const loadRightVerses = async () => {
        try {
            const container = document.getElementById('heroRightVerses');
            if (!container) return;

            const response = await fetch('hero2.json');
            if (!response.ok) return;
            const verses = await response.json();

            container.innerHTML = '';

            // Flatten verses into single lines
            const lines = [];
            verses.forEach(verse => {
                const parts = verse.split('\n');
                parts.forEach(part => {
                    const trimmed = part.trim();
                    if (trimmed) {
                        lines.push(trimmed);
                    }
                });
            });

            if (lines.length === 0) return;

            let currentLineIndex = 0;
            let fadeOutTimeoutId = null;
            let nextLineTimeoutId = null;

            const showLine = (index) => {
                if (fadeOutTimeoutId) clearTimeout(fadeOutTimeoutId);
                if (nextLineTimeoutId) clearTimeout(nextLineTimeoutId);

                container.innerHTML = '';

                const block = document.createElement('div');
                block.className = 'verse-block';
                block.style.opacity = '0';
                block.textContent = lines[index];

                container.appendChild(block);

                // Trigger reflow to ensure the CSS opacity transition is applied
                block.offsetHeight;

                // Smooth fade-in
                block.style.opacity = '1';

                // Wait 4 seconds, then fade out
                fadeOutTimeoutId = setTimeout(() => {
                    if (!container.contains(block)) return;
                    block.style.opacity = '0';
                    nextLineTimeoutId = setTimeout(() => {
                        if (!container.contains(block)) return;
                        currentLineIndex = (index + 1) % lines.length;
                        showLine(currentLineIndex);
                    }, 1000);
                }, 4000);
            };

            showLine(currentLineIndex);

            // Hook up next/prev arrow buttons
            const prevBtn = document.getElementById('heroVersePrev');
            const nextBtn = document.getElementById('heroVerseNext');

            if (prevBtn && nextBtn) {
                prevBtn.addEventListener('click', () => {
                    currentLineIndex = (currentLineIndex - 1 + lines.length) % lines.length;
                    showLine(currentLineIndex);
                });
                nextBtn.addEventListener('click', () => {
                    currentLineIndex = (currentLineIndex + 1) % lines.length;
                    showLine(currentLineIndex);
                });
            }

        } catch (err) {
            console.error('Error loading right verses:', err);
        }
    };
    loadRightVerses();

    // --- Interactive 3D Parallax & Spotlight Mouse Effect for About Feature Cards ---
    const featureCards = document.querySelectorAll('.about-feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Convert to percentage coordinates for spotlights
            const xPct = (x / rect.width) * 100;
            const yPct = (y / rect.height) * 100;

            card.style.setProperty('--mouse-x', `${xPct}%`);
            card.style.setProperty('--mouse-y', `${yPct}%`);

            // Calculate 3D Parallax tilt degrees (max 8 degrees for elegant feel)
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const tiltX = -((y - centerY) / centerY) * 8; // Tilt up/down
            const tiltY = ((x - centerX) / centerX) * 8;   // Tilt left/right

            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            card.style.setProperty('--mouse-x', '50%');
            card.style.setProperty('--mouse-y', '50%');
        });
    });
});
