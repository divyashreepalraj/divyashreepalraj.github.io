/**
 * TESTIMONIALS CAROUSEL ENGINE
 * Divya Shree P - Portfolio Website
 */

export const initTestimonials = () => {

    const container = document.querySelector(
        '.testimonial-carousel-container'
    );

    const track = document.querySelector(
        '.testimonial-track'
    );

    const prevBtn = document.querySelector(
        '.carousel-btn-prev'
    );

    const nextBtn = document.querySelector(
        '.carousel-btn-next'
    );

    const dotsContainer = container?.querySelector('.carousel-dots');

    if (!container || !track) return;

    const cards = Array.from(
        track.querySelectorAll('.testimonial-card')
    );

    if (!cards.length) return;


    /* =====================================================
       DYNAMIC STAR RATINGS
    ===================================================== */

    const renderRatings = () => {

        const ratings = document.querySelectorAll(
            '.testimonial-rating'
        );

        ratings.forEach((ratingElement) => {

            const rating = Math.max(
                0,
                Math.min(
                    5,
                    parseFloat(
                        ratingElement.dataset.rating
                    ) || 0
                )
            );

            ratingElement.innerHTML = '';

            for (let i = 1; i <= 5; i++) {

                const star =
                    document.createElement('span');

                star.className = 'rating-star';

                /*
                 * Full star
                 */
                if (rating >= i) {

                    star.classList.add('full');

                /*
                 * Half star
                 */
                } else if (rating >= i - 0.5) {

                    star.classList.add('half');

                /*
                 * Empty star
                 */
                } else {

                    star.classList.add('empty');

                }

                star.textContent = '★';

                ratingElement.appendChild(star);

            }

            ratingElement.setAttribute(
                'aria-label',
                `${rating} out of 5 stars`
            );

        });

    };

    renderRatings();


    /* =====================================================
       STATE
    ===================================================== */

    let currentIndex = 0;

    let cardsPerView = 2;

    let autoSlideTimer = null;

    let resizeTimer = null;

    let gesture = null;
    let suppressDragClick = false;
    const AUTOPLAY_INTERVAL = 5000;
    const DRAG_THRESHOLD = 8;
    const SWIPE_THRESHOLD = 40;


    /* =====================================================
       RESPONSIVE CARDS PER VIEW
    ===================================================== */

    const getCardsPerView = () => {

        if (window.innerWidth >= 768) {
        return 2;
    }

    return 1;

    };


    /* =====================================================
       REDUCED MOTION
    ===================================================== */

    const isReducedMotion = () => {

        return window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

    };


    /* =====================================================
       MAX INDEX
    ===================================================== */

    const getMaxIndex = () => {

        return Math.max(
            0,
            cards.length - cardsPerView
        );

    };


    /* =====================================================
       PAGE COUNT
    ===================================================== */

    const getPageCount = () => {

    return Math.max(
        1,
        Math.ceil(
            cards.length / cardsPerView
        )
    );

};

    /* =====================================================
       CURRENT PAGE
    ===================================================== */

    const getCurrentPage = () => {

    const maxIndex = getMaxIndex();

    if (currentIndex >= maxIndex) {
        return getPageCount() - 1;
    }

    return Math.floor(
        currentIndex / cardsPerView
    );

};


    /* =====================================================
       CREATE DOTS
    ===================================================== */

    const createDots = () => {

        if (!dotsContainer) return;

        dotsContainer.innerHTML = '';

        const pageCount =
            getPageCount();

        if (pageCount <= 1) return;


        for (let i = 0; i < pageCount; i++) {

            const dot =
                document.createElement('button');

            dot.type = 'button';

            dot.className =
                `carousel-dot ${
                    i === getCurrentPage()
                        ? 'active'
                        : ''
                }`;

            dot.setAttribute(
                'aria-label',
                `Go to testimonial slide ${i + 1}`
            );

            dot.setAttribute(
                'aria-selected',
                i === getCurrentPage()
                    ? 'true'
                    : 'false'
            );


            dot.addEventListener(
                'click',
                () => {

                    currentIndex =
                        Math.min(
                            i * cardsPerView,
                            getMaxIndex()
                        );

                    updateSlider();

                    restartAutoSlide();

                }
            );


            dotsContainer.appendChild(dot);

        }

    };


    /* =====================================================
       GET ACTUAL CARD WIDTH
    ===================================================== */

    const getCardWidth = () => {

        if (!cards[0]) return 0;

        return cards[0]
            .getBoundingClientRect()
            .width;

    };


    /* =====================================================
       GET ACTUAL GAP
    ===================================================== */

    const getGap = () => {

        const styles =
            window.getComputedStyle(track);

        return parseFloat(styles.gap) || 0;

    };


    const getStep = () => getCardWidth() + getGap();

    /* =====================================================
       UPDATE SLIDER
    ===================================================== */

    const updateSlider = (
        animate = true
    ) => {

        const maxIndex =
            getMaxIndex();


        /* Keep index valid */

        currentIndex =
            Math.max(
                0,
                Math.min(
                    currentIndex,
                    maxIndex
                )
            );


        const moveDistance = currentIndex * getStep();

        /*
         * Respect reduced motion.
         */

        if (
            !animate ||
            isReducedMotion()
        ) {

            track.style.transition =
                'none';

        } else {

            track.style.transition =
                'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)';

        }


        track.style.transform =
            `translate3d(-${moveDistance}px, 0, 0)`;


        /* =================================================
           UPDATE DOTS
        ================================================= */

        if (dotsContainer) {

            const currentPage =
                getCurrentPage();

            const dots =
                Array.from(
                    dotsContainer.children
                );


            dots.forEach(
                (dot, index) => {

                    const active =
                        index === currentPage;

                    dot.classList.toggle(
                        'active',
                        active
                    );

                    dot.setAttribute(
                        'aria-selected',
                        active
                            ? 'true'
                            : 'false'
                    );

                }
            );

        }

    };


    /* =====================================================
       NEXT
    ===================================================== */

    const nextSlide = () => {

        const maxIndex =
            getMaxIndex();


        if (currentIndex >= maxIndex) {

            currentIndex = 0;

        } else {

            currentIndex =
                Math.min(
                    currentIndex +
                    cardsPerView,
                    maxIndex
                );

        }


        updateSlider();

    };


    /* =====================================================
       PREVIOUS
    ===================================================== */

    const previousSlide = () => {

        const maxIndex =
            getMaxIndex();


        if (currentIndex <= 0) {

            currentIndex = maxIndex;

        } else {

            currentIndex = (getCurrentPage() - 1) * cardsPerView;

        }


        updateSlider();

    };


    /* =====================================================
       AUTOPLAY
    ===================================================== */

    const startAutoSlide = () => {

        if (
            isReducedMotion() ||
            autoSlideTimer ||
            gesture
        ) {
            return;
        }


        autoSlideTimer =
            setInterval(
                nextSlide,
                AUTOPLAY_INTERVAL
            );

    };


    const stopAutoSlide = () => {

        if (!autoSlideTimer) return;

        clearInterval(
            autoSlideTimer
        );

        autoSlideTimer = null;

    };


    const restartAutoSlide = () => {

        stopAutoSlide();

        startAutoSlide();

    };


    /* =====================================================
       BUTTONS
    ===================================================== */

    prevBtn?.addEventListener(
        'click',
        () => {

            previousSlide();

            restartAutoSlide();

        }
    );


    nextBtn?.addEventListener(
        'click',
        () => {

            nextSlide();

            restartAutoSlide();

        }
    );


    /* =====================================================
       HOVER PAUSE
    ===================================================== */

    container.addEventListener(
        'mouseenter',
        stopAutoSlide
    );


    container.addEventListener(
        'mouseleave',
        startAutoSlide
    );


    /* =====================================================
       FOCUS PAUSE
    ===================================================== */

    container.addEventListener(
        'focusin',
        stopAutoSlide
    );


    container.addEventListener(
        'focusout',
        startAutoSlide
    );


    /* =====================================================
       RESIZE
    ===================================================== */

    window.addEventListener(
        'resize',
        () => {

            clearTimeout(
                resizeTimer
            );


            resizeTimer =
                setTimeout(
                    () => {

                        const newCardsPerView =
                            getCardsPerView();


                        /*
                         * Rebuild carousel when
                         * breakpoint changes.
                         */

                        if (
                            newCardsPerView !==
                            cardsPerView
                        ) {

                            cardsPerView =
                                newCardsPerView;

                            currentIndex = 0;

                            createDots();

                        }


                        /*
                         * Recalculate actual
                         * card dimensions.
                         */

                        updateSlider(false);

                    },
                    150
                );

        }
    );


    /* =====================================================
       POINTER SWIPE
    ===================================================== */

    track.addEventListener('pointerdown', (event) => {
        if (!event.isPrimary || event.button !== 0 || gesture || getMaxIndex() === 0) return;
        suppressDragClick = false;
        gesture = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            dragging: false,
        };
        stopAutoSlide();
    });

    window.addEventListener('pointermove', (event) => {
        if (event.pointerId !== gesture?.pointerId) return;
        const deltaX = event.clientX - gesture.startX;
        const deltaY = event.clientY - gesture.startY;

        if (!gesture.dragging) {
            if (Math.abs(deltaX) < DRAG_THRESHOLD || Math.abs(deltaX) <= Math.abs(deltaY)) return;
            gesture.dragging = true;
            track.setPointerCapture(event.pointerId);
        }

        const step = getStep();
        const offset = Math.min(0, Math.max(-getMaxIndex() * step, -currentIndex * step + deltaX));
        track.style.transition = 'none';
        track.style.transform = `translate3d(${offset}px, 0, 0)`;
    });

    const finishGesture = (event) => {
        if (event.pointerId !== gesture?.pointerId) return;
        const { dragging, startX } = gesture;
        gesture = null;

        if (dragging) {
            suppressDragClick = event.type === 'pointerup';
            const deltaX = event.clientX - startX;

            if (suppressDragClick && deltaX <= -SWIPE_THRESHOLD) {
                nextSlide();
            } else if (suppressDragClick && deltaX >= SWIPE_THRESHOLD) {
                previousSlide();
            } else {
                updateSlider();
            }
        }

        if (!container.matches(':focus-within') &&
            (event.pointerType !== 'mouse' || !container.matches(':hover'))) {
            startAutoSlide();
        }
    };

    window.addEventListener('pointerup', finishGesture);
    window.addEventListener('pointercancel', finishGesture);
    track.addEventListener('lostpointercapture', (event) => {
        if (event.target === track) finishGesture(event);
    });

    // Prevent native link dragging and keep a swipe from opening a LinkedIn profile.
    track.addEventListener('dragstart', (event) => event.preventDefault());
    track.addEventListener('click', (event) => {
        if (!suppressDragClick || event.detail === 0) return;
        suppressDragClick = false;
        event.preventDefault();
        event.stopPropagation();
    }, true);


    /* =====================================================
       INITIALIZE
    ===================================================== */

    cardsPerView =
        getCardsPerView();

    createDots();


    /*
     * Wait until layout is fully calculated.
     */

    requestAnimationFrame(
        () => {

            updateSlider(false);

            startAutoSlide();

        }
    );

};