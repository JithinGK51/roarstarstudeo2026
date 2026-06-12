/**
 * Dynamic navbar tint — matches the section currently behind the header.
 */
(function () {
    const DEFAULT_TINT = [12, 11, 18];

    const CLASS_TINTS = {
        hero: [120, 28, 48],
        'about-section': [179, 22, 44],
        'about-hero-section': [145, 32, 52],
        'about-vision-section': [90, 45, 95],
        'about-mission-section': [12, 11, 18],
        'about-founders-section': [100, 38, 58],
        'about-strength-section': [12, 11, 18],
        'about-journey-section': [75, 40, 88],
        'universe-section': [72, 52, 118],
        'universe-hero': [130, 38, 62],
        'cosmic-chronicles': [95, 42, 88],
        'split-scroll-section': [55, 48, 105],
        'exclusive-assets-section': [40, 35, 72],
        'movies-carousel-section': [145, 32, 58],
        'featured-movie-section': [22, 18, 24],
        'origin-section': [12, 11, 18],
        'awards-section': [100, 28, 48],
        'stats-banner-section': [18, 14, 22],
        'video-gallery-section': [12, 11, 18],
        'cast-crew-section': [12, 11, 18],
        'news-section': [100, 22, 38],
        'news-hero': [85, 28, 48],
        'featured-news-section': [12, 11, 18],
        'news-grid-section': [12, 11, 18],
        'mission-section': [135, 72, 32],
        'characters-hero': [68, 42, 110],
        'gallery-section': [48, 36, 88],
        'careers-hero': [130, 28, 50],
        'features-bar-section': [12, 11, 18],
        'culture-section': [12, 11, 18],
        'open-roles-section': [12, 11, 18],
        'talent-pool-section': [95, 38, 55],
        'contact-main': [48, 32, 58],
    };

    const parseTintAttr = (value) => {
        if (!value) return null;
        const parts = value.split(',').map((n) => parseInt(n.trim(), 10));
        if (parts.length >= 3 && parts.every((n) => !Number.isNaN(n))) {
            return parts.slice(0, 3);
        }
        return null;
    };

    const tintFromElement = (el) => {
        const attrTint = parseTintAttr(el.getAttribute('data-nav-tint'));
        if (attrTint) return attrTint;

        for (const cls of el.classList) {
            if (CLASS_TINTS[cls]) return CLASS_TINTS[cls];
        }
        return null;
    };

    const luminance = ([r, g, b]) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    const applyTint = (navbar, rgb, mobileMenu) => {
        const [r, g, b] = rgb;
        navbar.style.setProperty('--nav-tint-r', r);
        navbar.style.setProperty('--nav-tint-g', g);
        navbar.style.setProperty('--nav-tint-b', b);

        const isLight = luminance(rgb) > 0.62;
        navbar.classList.toggle('nav-theme-light', isLight);

        if (mobileMenu) {
            mobileMenu.style.background = `rgba(${r}, ${g}, ${b}, 0.94)`;
        }
    };

    const getSections = () => {
        const main = document.querySelector('main');
        if (!main) return [];

        const marked = [...main.querySelectorAll('[data-nav-tint]')];
        if (marked.length) return marked;

        const sections = [...main.querySelectorAll('section')];
        if (sections.length) return sections;

        return [main];
    };

    const resolvePageDefault = () => {
        const body = document.body;
        for (const cls of body.classList) {
            if (CLASS_TINTS[cls]) return CLASS_TINTS[cls];
        }
        return DEFAULT_TINT;
    };

    window.initDynamicNavbarTheme = function initDynamicNavbarTheme(navbar) {
        if (!navbar || navbar.dataset.themeInit === '1') return;
        navbar.dataset.themeInit = '1';

        const mobileMenu = navbar.querySelector('.mobile-menu');
        const pageDefault = resolvePageDefault();
        let sections = getSections();
        let sectionTints = sections.map((el) => tintFromElement(el) || pageDefault);

        if (!sections.length) {
            sections = [document.body];
            sectionTints = [pageDefault];
        }

        let currentTint = sectionTints[0] || pageDefault;
        let rafId = null;

        const probeY = () => Math.min(navbar.offsetHeight || 88, window.innerHeight * 0.14);

        const pickSectionIndex = () => {
            const y = probeY();
            let index = 0;

            for (let i = 0; i < sections.length; i++) {
                const rect = sections[i].getBoundingClientRect();
                if (rect.top <= y && rect.bottom > y) {
                    index = i;
                    return index;
                }
                if (rect.top > y) break;
                index = i;
            }

            const last = sections.length - 1;
            if (last >= 0 && sections[last].getBoundingClientRect().top < y) {
                index = last;
            }
            return index;
        };

        const update = () => {
            rafId = null;
            const i = pickSectionIndex();
            const next = sectionTints[i] || pageDefault;

            if (
                next[0] === currentTint[0] &&
                next[1] === currentTint[1] &&
                next[2] === currentTint[2]
            ) {
                return;
            }

            currentTint = next;
            applyTint(navbar, currentTint, mobileMenu);
        };

        const scheduleUpdate = () => {
            if (rafId !== null) return;
            rafId = requestAnimationFrame(update);
        };

        applyTint(navbar, currentTint, mobileMenu);
        scheduleUpdate();

        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate, { passive: true });

        if (window.lenis && typeof window.lenis.on === 'function') {
            window.lenis.on('scroll', scheduleUpdate);
        }

        return () => {
            window.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleUpdate);
        };
    };
})();
