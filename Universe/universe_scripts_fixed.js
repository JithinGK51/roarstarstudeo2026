// ============================================================
// SPLIT SCROLL — UNIVERSE SECTION 3
// Right panel uses JS-driven fixed positioning because
// CSS position:sticky is broken when body has overflow-x:hidden
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    const chapterBlocks    = document.querySelectorAll('.chapter-block');
    const chapterImage     = document.getElementById('chapter-image');
    const stickyPanel      = document.querySelector('.sticky-visual-inner');
    const splitSection     = document.querySelector('.split-scroll-section');
    const particlesContainer = document.getElementById('split-particles');
    const csImageOverlay   = document.getElementById('cs-image-overlay');

    if (!splitSection || !stickyPanel) return;


    // ── Preload all chapter images ──────────────────────────
    ['chapter1.png', 'chapter2.png'].forEach(name => {
        const img = new Image();
        img.src = `assect/session3/${name}`;
    });

    // ── JS-Driven sticky positioning ────────────────────────
    // CSS sticky breaks when any ancestor has overflow set (body overflow-x:hidden).
    // We replicate sticky behaviour with requestAnimationFrame.
    function updatePanelPosition() {
        const rect = splitSection.getBoundingClientRect();
        const panelW = stickyPanel.offsetWidth;

        if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
            // Section spans the full viewport → make panel fixed
            stickyPanel.style.position = 'fixed';
            stickyPanel.style.top      = '0';
            stickyPanel.style.right    = '0';
            stickyPanel.style.width    = panelW + 'px';
            stickyPanel.style.height   = '100vh';
        } else if (rect.bottom < window.innerHeight && rect.bottom > 0) {
            // Section ending → pin panel to bottom of section
            stickyPanel.style.position = 'absolute';
            stickyPanel.style.top      = 'auto';
            stickyPanel.style.bottom   = '0';
            stickyPanel.style.right    = '0';
            stickyPanel.style.width    = '100%';
            stickyPanel.style.height   = '100vh';
        } else {
            // Section not yet reached → normal flow at top
            stickyPanel.style.position = 'absolute';
            stickyPanel.style.top      = '0';
            stickyPanel.style.bottom   = 'auto';
            stickyPanel.style.right    = '0';
            stickyPanel.style.width    = '100%';
            stickyPanel.style.height   = '100vh';
        }
    }

    // Recalculate on scroll and resize
    window.addEventListener('scroll',  updatePanelPosition, { passive: true });
    window.addEventListener('resize',  updatePanelPosition, { passive: true });
    updatePanelPosition(); // initial call

    const imageWrapper = chapterImage ? chapterImage.closest('.image-wrapper') : null;

    // ── IntersectionObserver — chapter detection ────────────
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                chapterBlocks.forEach(b => b.classList.remove('active'));
                entry.target.classList.add('active');
                const imgName = entry.target.getAttribute('data-image');
                const isComingSoon = entry.target.classList.contains('coming-soon-block');
                if (imgName) swapImage(imgName, isComingSoon);
            }
        });
    }, { threshold: 0.35 });

    chapterBlocks.forEach(b => observer.observe(b));

    // ── Image crossfade + coming-soon blur ──────────────────
    let activeImage = '';
    function swapImage(name, comingSoon = false) {
        if (!chapterImage) return;

        // Toggle blur + overlay on the right panel
        if (imageWrapper) {
            if (comingSoon) {
                imageWrapper.classList.add('cs-image-blur');
            } else {
                imageWrapper.classList.remove('cs-image-blur');
            }
        }
        if (csImageOverlay) {
            if (comingSoon) {
                csImageOverlay.classList.add('visible');
            } else {
                csImageOverlay.classList.remove('visible');
            }
        }

        if (activeImage === name) return;
        activeImage = name;
        chapterImage.classList.remove('visible');
        setTimeout(() => {
            chapterImage.src = `assect/session3/${name}`;
            chapterImage.onload = () => requestAnimationFrame(() => chapterImage.classList.add('visible'));
            if (chapterImage.complete) {
                requestAnimationFrame(() => chapterImage.classList.add('visible'));
            }
        }, 250);
    }



    // ── Activate chapter 1 immediately ─────────────────────
    const first = chapterBlocks[0];
    if (first) {
        first.classList.add('active');
        const name = first.getAttribute('data-image');
        if (name && chapterImage) {
            activeImage = name;
            chapterImage.src = `assect/session3/${name}`;
            // Show once loaded
            chapterImage.onload = () => chapterImage.classList.add('visible');
            if (chapterImage.complete) chapterImage.classList.add('visible');
        }
    }

    // ── Ambient particles ───────────────────────────────────
    if (particlesContainer) {
        for (let i = 0; i < 20; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.width  = `${Math.random() * 3 + 1}px`;
            p.style.height = p.style.width;
            p.style.left   = `${Math.random() * 100}%`;
            p.style.top    = `${Math.random() * 100}%`;
            p.style.animationDelay    = `-${Math.random() * 20}s`;
            p.style.animationDuration = `${15 + Math.random() * 10}s`;
        particlesContainer.appendChild(p);
        }
    }

    // ── Image Download / Drag Protection ───────────────────
    const imgEl     = document.getElementById('chapter-image');
    const shieldEl  = document.querySelector('.image-shield');
    const wrapperEl = document.getElementById('chapter-image-wrapper');

    const blockEvent = (e) => e.preventDefault();

    [imgEl, shieldEl, wrapperEl].forEach(el => {
        if (!el) return;
        el.addEventListener('dragstart',   blockEvent);
        el.addEventListener('contextmenu', blockEvent);
        el.addEventListener('selectstart', blockEvent);
        el.addEventListener('mousedown', (e) => {
            if (e.button !== 0) e.preventDefault(); // block right-click press
        });
    });
});

