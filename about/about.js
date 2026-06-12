document.addEventListener('DOMContentLoaded', () => {
    // Instantiate dynamic Universe Background
    if (typeof UniverseBackground !== 'undefined') {
        new UniverseBackground();
    }

    // Parallax Mandala
    const mandala = document.querySelector('.mandala-decoration');
    if (mandala) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            mandala.style.transform = `rotate(${scrolled * 0.05}deg)`;
        });
    }

    // Scroll reveal for sections
    const observerOptions = {
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal-on-scroll');
        revealObserver.observe(section);
    });
});
