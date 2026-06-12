document.addEventListener('DOMContentLoaded', () => {
    // Enhanced Interactive Carousel Logic for Section 2 (Featured Movies)
    const movieData = [
        {
            titleMain: "MAHAVATAR",
            titleBold: "KRISHNA",
            subtitle: "BIRTH PLACE",
            description: "The sacred prison of Mathura. Where the divine light descended to shatter the darkness of tyranny.",
            posterImg: "asset/s1/m-5.png",
            year: "2025",
            languages: "Hindi · Tamil · Telugu · English"
        },
        {
            titleMain: "MAHAVATAR",
            titleBold: "KRISHNA",
            subtitle: "RADHA",
            description: "Experience the eternal bond of divine love. The celestial devotion that transcends the cosmic realms.",
            posterImg: "asset/s1/m-2.png",
            year: "2025",
            languages: "Hindi · Tamil · Telugu · English"
        },
        {
            titleMain: "MAHAVATAR",
            titleBold: "KRISHNA",
            subtitle: "BALRAM",
            description: "The strength of righteousness. Witness the mighty elder brother, the eternal protector of Dharma.",
            posterImg: "asset/s1/m-3.png",
            year: "2025",
            languages: "Hindi · Tamil · Telugu · English"
        },
        {
            titleMain: "MAHAVATAR",
            titleBold: "KRISHNA",
            subtitle: "KRISHNA",
            description: "The Supreme Personality of Godhead. Witness the divine architect in His glorious form.",
            posterImg: "asset/s1/m-4.png",
            year: "2025",
            languages: "Hindi · Tamil · Telugu · English"
        },
        {
            titleMain: "MAHAVATAR",
            titleBold: "KRISHNA",
            subtitle: "HIS ABODE",
            description: "The golden gates of Dwaraka. The eternal kingdom created by the supreme architect of the universe.",
            posterImg: "asset/s1/m-6.png",
            year: "2025",
            languages: "Hindi · Tamil · Telugu · English"
        },
        {
            titleMain: "MAHAVATAR",
            titleBold: "KRISHNA",
            subtitle: "ENEMIES",
            description: "The rise of demonic forces. Witness the epic battle against Kansa and the agents of Adharma.",
            posterImg: "asset/s1/m-1.png",
            year: "2025",
            languages: "Hindi · Tamil · Telugu · English"
        }
    ];

    let activeIndex = 0;
    const detailsTitleMain = document.querySelector('.details-title-main');
    const detailsTitleBold = document.querySelector('.details-title-bold');
    const dividerText = document.querySelector('.divider-text');
    const detailsDescription = document.querySelector('.details-description');
    const activePosterImg = document.getElementById('activePosterImg');
    const posterTitleMain = document.querySelector('.poster-title-main');
    const posterTitleBold = document.querySelector('.poster-title-bold');
    const pDividerText = document.querySelector('.p-divider-text');
    const posterYear = document.querySelector('.poster-year');
    const metaYear = document.querySelector('.details-meta .meta-item:first-child .meta-text');
    const carouselPrevBtn = document.getElementById('carouselPrevBtn');
    const carouselNextBtn = document.getElementById('carouselNextBtn');
    const dotsContainer = document.getElementById('carouselDots');

    if (detailsTitleMain && carouselPrevBtn && carouselNextBtn && dotsContainer) {
        // Generate dots dynamically
        dotsContainer.innerHTML = '';
        movieData.forEach((_, idx) => {
            const dot = document.createElement('span');
            dot.className = `dot ${idx === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => {
                activeIndex = idx;
                updateFeaturedMovie(activeIndex);
            });
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.carousel-dots-container .dot');

        function updateFeaturedMovie(index) {
            const data = movieData[index];
            
            // Elements to transition
            const elementsToFade = [
                detailsTitleMain, detailsTitleBold, dividerText, detailsDescription, 
                activePosterImg, posterTitleMain, posterTitleBold, pDividerText, posterYear, metaYear
            ];
            
            elementsToFade.forEach(el => {
                if (el) {
                    el.style.opacity = 0;
                    el.style.transform = 'translateY(10px)';
                    el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                }
            });

            setTimeout(() => {
                if (detailsTitleMain) detailsTitleMain.textContent = data.titleMain;
                if (detailsTitleBold) detailsTitleBold.textContent = data.titleBold;
                if (dividerText) dividerText.textContent = data.subtitle;
                if (detailsDescription) detailsDescription.textContent = data.description;
                if (activePosterImg) activePosterImg.src = data.posterImg;
                if (posterTitleMain) posterTitleMain.textContent = data.titleMain;
                if (posterTitleBold) posterTitleBold.textContent = data.titleBold;
                if (pDividerText) pDividerText.textContent = data.subtitle;
                if (posterYear) posterYear.textContent = data.year;
                if (metaYear) metaYear.textContent = data.year;

                elementsToFade.forEach(el => {
                    if (el) {
                        el.style.opacity = 1;
                        el.style.transform = 'translateY(0)';
                    }
                });

                // Update active dots
                dots.forEach((dot, idx) => {
                    if (idx === index) {
                        dot.classList.add('active');
                    } else {
                        dot.classList.remove('active');
                    }
                });
            }, 300);
        }

        carouselPrevBtn.addEventListener('click', () => {
            activeIndex = (activeIndex - 1 + movieData.length) % movieData.length;
            updateFeaturedMovie(activeIndex);
        });

        carouselNextBtn.addEventListener('click', () => {
            activeIndex = (activeIndex + 1) % movieData.length;
            updateFeaturedMovie(activeIndex);
        });
        
        // Auto transition every 6 seconds
        setInterval(() => {
            activeIndex = (activeIndex + 1) % movieData.length;
            updateFeaturedMovie(activeIndex);
        }, 6000);
    }

    // Simple parallax effect for movie cards
    const cards = document.querySelectorAll('.movie-card');
    window.addEventListener('mousemove', (e) => {
        // ... (rest of the code)
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const cardCenterX = rect.left + rect.width / 2;
            const cardCenterY = rect.top + rect.height / 2;

            const moveX = (clientX - cardCenterX) * 0.01;
            const moveY = (clientY - cardCenterY) * 0.01;

            card.style.transform = `translate(${moveX}px, ${moveY}px) scale(1)`;
        });
    });

    // Video Gallery Carousel Logic
    const carouselInner = document.getElementById('videoCarousel');
    const prevBtn = document.getElementById('galleryPrev');
    const nextBtn = document.getElementById('galleryNext');
    let currentIndex = 0;

    if (carouselInner && prevBtn && nextBtn) {
        const getCardsPerView = () => {
            const containerWidth = carouselInner.parentElement.offsetWidth;
            const cardTotalWidth = 590 + 24;
            return Math.max(1, Math.floor(containerWidth / cardTotalWidth));
        };

        const updateCarousel = () => {
            const firstCard = carouselInner.querySelector('.video-card');
            const cardWidth = (firstCard ? firstCard.offsetWidth : 590) + 24; 
            carouselInner.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

            // Disable buttons at ends
            const cardsPerView = getCardsPerView();
            const totalCards = carouselInner.querySelectorAll('.video-card').length;

            prevBtn.disabled = currentIndex === 0;
            nextBtn.disabled = currentIndex >= totalCards - cardsPerView;
        };

        nextBtn.addEventListener('click', () => {
            const cardsPerView = getCardsPerView();
            const totalCards = carouselInner.querySelectorAll('.video-card').length;
            if (currentIndex < totalCards - cardsPerView) {
                currentIndex++;
                updateCarousel();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        // Initialize and handle resize
        updateCarousel();
        window.addEventListener('resize', updateCarousel);
    }

    // Cast & Crew Carousel Logic
    const crewCarouselInner = document.getElementById('crewCarousel');
    const crewPrevBtn = document.getElementById('crewPrev');
    const crewNextBtn = document.getElementById('crewNext');
    let crewCurrentIndex = 0;

    if (crewCarouselInner && crewPrevBtn && crewNextBtn) {
        const getCrewCardsPerView = () => {
            const containerWidth = crewCarouselInner.parentElement.offsetWidth;
            const cardTotalWidth = 240 + 20; // card width + gap
            return Math.max(1, Math.floor(containerWidth / cardTotalWidth));
        };

        const updateCrewCarousel = () => {
            const firstCard = crewCarouselInner.querySelector('.crew-card');
            const cardWidth = (firstCard ? firstCard.offsetWidth : 240) + 20; 
            crewCarouselInner.style.transform = `translateX(-${crewCurrentIndex * cardWidth}px)`;

            const cardsPerView = getCrewCardsPerView();
            const totalCards = crewCarouselInner.querySelectorAll('.crew-card').length;

            crewPrevBtn.disabled = crewCurrentIndex === 0;
            crewNextBtn.disabled = crewCurrentIndex >= totalCards - cardsPerView;
        };

        crewNextBtn.addEventListener('click', () => {
            const cardsPerView = getCrewCardsPerView();
            const totalCards = crewCarouselInner.querySelectorAll('.crew-card').length;
            if (crewCurrentIndex < totalCards - cardsPerView) {
                crewCurrentIndex++;
                updateCrewCarousel();
            }
        });

        crewPrevBtn.addEventListener('click', () => {
            if (crewCurrentIndex > 0) {
                crewCurrentIndex--;
                updateCrewCarousel();
            }
        });

        updateCrewCarousel();
        window.addEventListener('resize', updateCrewCarousel);
    }
});
