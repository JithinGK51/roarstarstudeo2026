document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Lenis Smooth Scroll (Spiritual/Gentle Motion)
    if (window.lenis) {
        window.lenis.destroy();
    }
    const lenis = new Lenis({
        duration: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        smooth: true,
        smoothTouch: true,
    });
    window.lenis = lenis;

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Integrate GSAP with Lenis
    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // 2. Divine Cosmos Canvas (Slow moving stars/dust)
    const canvas = document.getElementById('divine-particles');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        let particles = [];

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        });

        function initParticles() {
            particles = [];
            const numParticles = window.innerWidth < 768 ? 60 : 150;
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius: Math.random() * 2 + 0.5,
                    vx: (Math.random() - 0.5) * 0.1,
                    vy: (Math.random() - 0.5) * 0.1,
                    alpha: Math.random() * 0.5 + 0.1
                });
            }
        }

        function drawParticles() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.x += p.vx;
                p.y -= p.vy; // slow upward drift
                
                if (p.y < 0) p.y = height;
                if (p.x < 0 || p.x > width) p.vx *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 204, 51, ${p.alpha})`; // gold dust
                ctx.shadowBlur = 10;
                ctx.shadowColor = 'rgba(255, 204, 51, 0.5)';
                ctx.fill();
            });
            requestAnimationFrame(drawParticles);
        }

        initParticles();
        drawParticles();
    }

    // 3. Floating Sanskrit Symbols in Hero
    const sanskritContainer = document.getElementById('sanskrit-container');
    if (sanskritContainer) {
        const symbols = ['ॐ', 'धर्म', 'कर्म', 'मोक्ष', 'शक्ति', 'ज्ञान', 'भक्ति', 'काल', 'सृष्टि', 'सत्य', 'अपेक्षा'];
        for (let i = 0; i < 20; i++) {
            const sym = document.createElement('div');
            sym.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            sym.style.position = 'absolute';
            sym.style.left = `${Math.random() * 90 + 5}%`;
            sym.style.top = `${Math.random() * 80 + 10}%`;
            sym.style.color = 'rgba(212, 162, 76, 0.12)';
            sym.style.fontSize = `${Math.random() * 35 + 20}px`;
            sym.style.fontFamily = '"Cinzel", serif';
            sym.style.pointerEvents = 'none';
            sanskritContainer.appendChild(sym);

            // Infinite premium drift with pre-scatter negative delays
            gsap.fromTo(sym, 
                {
                    y: 100,
                    opacity: 0,
                    scale: 0.8
                },
                {
                    y: -150 - Math.random() * 200,
                    x: (Math.random() - 0.5) * 80,
                    rotation: (Math.random() - 0.5) * 90,
                    opacity: 0.25,
                    scale: 1.2,
                    duration: Math.random() * 12 + 12,
                    repeat: -1,
                    ease: "sine.inOut",
                    delay: Math.random() * -24
                }
            );
        }
    }

    // 4. Hero Divine Entrance Animation
    gsap.fromTo("#hero-content > *", 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, stagger: 0.2, ease: "power3.out", delay: 0.3 }
    );

    // 5. Scroll Reveal for Sacred Panels (Composite Cards)
    const compositeCards = document.querySelectorAll('.divine-composite-card');
    compositeCards.forEach((card) => {
        gsap.fromTo(card, 
            { y: 80, opacity: 0 },
            { 
                y: 0, opacity: 1, 
                duration: 1.5, 
                ease: "power2.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // 6. Sacred Particle Systems per character (Vanilla JS generation)
    function createAuraParticles(containerClass, color, type = 'drift') {
        const containers = document.querySelectorAll(containerClass);
        containers.forEach(container => {
            for(let i=0; i<20; i++) {
                let p = document.createElement('div');
                p.style.position = 'absolute';
                p.style.background = color;
                p.style.borderRadius = '50%';
                p.style.left = Math.random() * 100 + '%';
                p.style.bottom = Math.random() * 30 + '%';
                p.style.opacity = '0';
                p.style.pointerEvents = 'none';
                
                // Character specific sizing and shadows
                if(type === 'embers') {
                    p.style.width = Math.random() * 4 + 1 + 'px';
                    p.style.height = p.style.width;
                    p.style.boxShadow = `0 0 8px ${color}`;
                } else if (type === 'sparks') {
                    p.style.width = Math.random() * 3 + 1 + 'px';
                    p.style.height = Math.random() * 15 + 5 + 'px'; // line sparks
                    p.style.boxShadow = `0 0 10px ${color}`;
                } else {
                    p.style.width = Math.random() * 6 + 2 + 'px';
                    p.style.height = p.style.width;
                    p.style.boxShadow = `0 0 15px ${color}`;
                    p.style.filter = 'blur(1px)';
                }

                container.appendChild(p);

                const parentPanel = container.closest('.divine-composite-card');
                if (parentPanel) {
                    parentPanel.addEventListener('mouseenter', () => {
                        let duration = Math.random() * 3 + 2;
                        let yMove = type === 'sparks' ? -200 : -100;
                        
                        gsap.to(p, {
                            y: -Math.random() * 100 + yMove,
                            x: (Math.random() - 0.5) * 80,
                            opacity: Math.random() * 0.6 + 0.2,
                            duration: duration,
                            repeat: -1,
                            ease: type === 'sparks' ? "power4.out" : "sine.inOut",
                            yoyo: type !== 'sparks'
                        });
                    });
                    parentPanel.addEventListener('mouseleave', () => {
                        gsap.killTweensOf(p);
                        gsap.to(p, { y: 0, x: 0, opacity: 0, duration: 1 });
                    });
                }
            }
        });
    }

    createAuraParticles('.krishna-particles', '#00b4ff', 'drift');   // Blue divine dust
    createAuraParticles('.narsimha-particles', '#ffd700', 'sparks'); // Explosive gold lines
    createAuraParticles('.hanuman-particles', '#ff5a00', 'embers');  // Orange fire embers
    createAuraParticles('.kalki-particles', '#ffffff', 'drift');     // Pure white celestial energy
    createAuraParticles('.parashurama-particles', '#d4a24c', 'embers'); // Gold embers
    createAuraParticles('.durga-particles', '#ff3c3c', 'embers');      // Crimson sparks

    // 7. Global Mouse Movement (Divine Parallax Attraction)
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.clientX) / 40;
        const yAxis = (window.innerHeight / 2 - e.clientY) / 40;
        
        // Subtle background movement
        gsap.to('.divine-clouds', { x: xAxis * 2, y: yAxis * 2, duration: 2, ease: "power2.out" });
        gsap.to('.celestial-rays', { x: `calc(-50% + ${xAxis * 1.5}px)`, y: yAxis * 1.5, duration: 2, ease: "power2.out" });
        gsap.to('#sanskrit-container', { x: xAxis * -1.5, y: yAxis * -1.5, duration: 2, ease: "power2.out" });
        
        // Subtle grid depth movement
        gsap.to('.character-grid', { x: xAxis * 0.8, y: yAxis * 0.8, duration: 2, ease: "power2.out" });
    });

    // 8. Grid Filter Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            compositeCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    gsap.killTweensOf(card);
                    card.style.display = 'flex';
                    gsap.fromTo(card, 
                        { opacity: 0, scale: 0.95 },
                        { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }
                    );
                } else {
                    gsap.killTweensOf(card);
                    gsap.to(card, {
                        opacity: 0,
                        scale: 0.95,
                        duration: 0.4,
                        ease: "power2.in",
                        onComplete: () => {
                            card.style.display = 'none';
                        }
                    });
                }
            });

            // Trigger scroll trigger refresh
            setTimeout(() => {
                ScrollTrigger.refresh();
            }, 450);
        });
    });
});

// 9. Sacred Scripture Modal (Divine Experience)
const scriptureData = {
    krishna: {
        id: "AVATAR VIII", title: "LORD KRISHNA", power: "CELESTIAL WISDOM", realm: "VAIKUNTHA", img: "assect/krishna.png", color: "rgba(0, 180, 255, 0.4)",
        desc: "The Divine Architect of the Bhagavad Gita. Descending into the mortal realm not merely to fight, but to engineer the fall of Adharma. As the supreme cosmic protector, his divine intellect and absolute calm steer the universe through its darkest storms."
    },
    narsimha: {
        id: "AVATAR IV", title: "MAHAVATAR NARSIMHA", power: "PRIMAL FURY", realm: "EARTH REALM", img: "assect/narsimha.png", color: "rgba(255, 215, 0, 0.4)",
        desc: "The ferocious Man-Lion incarnation, summoned from a pillar by pure devotion. Shattering the boundaries of time, day, night, man, and beast, Narsimha represents the unstoppable wrath of the cosmos rushing to protect the innocent."
    },
    hanuman: {
        id: "ETERNAL DEVOTEE", title: "LORD HANUMAN", power: "INFINITE DEVOTION", realm: "KISHKINDHA", img: "assect/hanuman.png", color: "rgba(255, 90, 0, 0.4)",
        desc: "The supreme embodiment of strength, devotion, and celestial intelligence. Bound by no single timeline, Hanuman traverses the epochs of the Mahavatar Universe as an immortal guardian, carrying the sacred name in his very heartbeat."
    },
    kalki: {
        id: "AVATAR X", title: "KALKI AVATAR", power: "COSMIC PURIFICATION", realm: "FUTURE EPOCH", img: "assect/kalki.png", color: "rgba(255, 255, 255, 0.4)",
        desc: "The final prophecy. Emerging from the darkest depths of Kali Yuga riding the white celestial steed Devadatta. Kalki wields the blazing sword of absolute cosmic purification to cleanse the realms and initiate the next Golden Age."
    },
    parashurama: {
        id: "WARRIOR SAGE", title: "PARASHURAMA", power: "AXE OF RETRIBUTION", realm: "MAHENDRAGIRI", img: "assect/parashurama.png", color: "rgba(212, 162, 76, 0.4)",
        desc: "The sixth avatar of Vishnu, an immortal warrior-sage who cleared the earth of tyranny. Armed with the celestial battle-axe given by Lord Shiva, he remains the ultimate symbol of fierce discipline and cosmic justice."
    },
    durga: {
        id: "GODDESS OF POWER", title: "DEVI DURGA", power: "DIVINE SHAKTI", realm: "MANIDVIPA", img: "assect/durga.png", color: "rgba(255, 60, 60, 0.4)",
        desc: "The supreme goddess and ultimate cosmic warrior, created by the combined light and power of all deities. Riding a ferocious lion, Durga wields the weapons of all gods to vanquish the shape-shifting demon Mahishasura and restore sacred peace."
    }
};

const modal = document.getElementById('scripture-modal');
let modalBg;
let closeBtn;

if (modal) {
    modalBg = modal.querySelector('.modal-backdrop');
    closeBtn = modal.querySelector('.modal-close');
}

window.openScripture = function(charKey) {
    const data = scriptureData[charKey];
    if(!data || !modal) return;

    // Populate data
    document.getElementById('modal-meta').textContent = `${data.id} • ${data.realm}`;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-title').style.textShadow = `0 0 30px ${data.color}`;
    document.getElementById('modal-desc').textContent = data.desc;
    document.getElementById('modal-power').textContent = data.power;
    document.getElementById('modal-realm').textContent = data.realm;
    document.getElementById('modal-img').src = data.img;
    
    document.getElementById('modal-aura').style.background = `radial-gradient(circle at center, ${data.color} 0%, transparent 60%)`;

    // Show modal
    modal.classList.add('active');
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    
    // Animate in
    gsap.fromTo(modalBg, { opacity: 0 }, { opacity: 1, duration: 1 });
    gsap.fromTo("#modal-img", { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, ease: "power2.out", delay: 0.2 });
    gsap.fromTo(".modal-content-col > *", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power2.out", delay: 0.4 });
    
    if(window.lenis) window.lenis.stop();
    document.body.style.overflow = 'hidden';
};

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        gsap.to(modal, { opacity: 0, duration: 0.8, ease: "power2.inOut", onComplete: () => {
            modal.classList.remove('active');
            document.documentElement.classList.remove('modal-open');
            document.body.classList.remove('modal-open');
            document.body.style.overflow = '';
            if(window.lenis) window.lenis.start();
            
            // Reset properties
            gsap.set(modal, { opacity: '' });
        }});
    });
}
