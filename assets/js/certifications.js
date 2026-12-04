/**
 * CERTIFICATIONS CAROUSEL ENGINE & LIGHTBOX MODAL
 * Divya Shree P - Portfolio Website
 */

export const initCertifications = () => {
    const container = document.querySelector('.cert-carousel-container');
    const track = document.querySelector('.cert-track');
    const prevBtn = document.querySelector('.cert-btn-prev');
    const nextBtn = document.querySelector('.cert-btn-next');
    const dotsContainer = document.querySelector('.cert-carousel-dots');
    const modalBackdrop = document.querySelector('.cert-modal-backdrop');
    const modalImg = document.querySelector('.cert-modal-img');
    const modalTitle = document.querySelector('.cert-modal-title');
    const modalClose = document.querySelector('.cert-modal-close');

    if (!container || !track) return;

    const cards = Array.from(track.querySelectorAll('.cert-card'));
    if (!cards.length) return;

    /* =====================================================
       STATE & CONSTANTS
    ===================================================== */
    let currentPage = 0;
    let cardsPerView = 2;
    let autoSlideTimer = null;
    let resizeTimer = null;
    let gesture = null;
    let suppressDragClick = false;
    const AUTOPLAY_INTERVAL = 6000;
    const DRAG_THRESHOLD = 8;
    const SWIPE_THRESHOLD = 40;

    /* =====================================================
       RESPONSIVE BREAKPOINT CARDS PER VIEW
    ===================================================== */
    const getCardsPerView = () => {
        if (window.innerWidth >= 768) {
            return 2;
        }
        return 1;
    };

    const isReducedMotion = () => {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    };

    const getMaxIndex = () => {
        return Math.max(0, cards.length - cardsPerView);
    };

    const getPageCount = () => {
        return Math.max(1, Math.ceil(cards.length / cardsPerView));
    };

    /* =====================================================
       CREATE DOTS PAGINATION
    ===================================================== */
    const createDots = () => {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';

        const pageCount = getPageCount();
        if (pageCount <= 1) return;

        for (let i = 0; i < pageCount; i++) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = `carousel-dot ${i === currentPage ? 'active' : ''}`;
            dot.setAttribute('aria-label', `Go to certificate slide ${i + 1}`);
            dot.setAttribute('aria-selected', i === currentPage ? 'true' : 'false');

            dot.addEventListener('click', () => {
                currentPage = i;
                updateSlider();
                restartAutoSlide();
            });

            dotsContainer.appendChild(dot);
        }
    };

    /* =====================================================
       CARD DIMENSIONS & STEP DISTANCE
    ===================================================== */
    const getCardWidth = () => {
        if (!cards[0]) return 0;
        return cards[0].getBoundingClientRect().width;
    };

    const getGap = () => {
        const styles = window.getComputedStyle(track);
        return parseFloat(styles.gap) || 0;
    };

    const getStep = () => getCardWidth() + getGap();
    const getPageOffset = () => Math.min(currentPage * cardsPerView, getMaxIndex()) * getStep();

    /* =====================================================
       UPDATE SLIDER TRANSFORM
    ===================================================== */
    const updateSlider = (animate = true) => {
        if (!animate || isReducedMotion()) {
            track.style.transition = 'none';
        } else {
            track.style.transition = 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)';
        }

        track.style.transform = `translate3d(${-getPageOffset()}px, 0, 0)`;

        // Update Dots Active State
        if (dotsContainer) {
            const dots = Array.from(dotsContainer.children);
            dots.forEach((dot, index) => {
                const active = index === currentPage;
                dot.classList.toggle('active', active);
                dot.setAttribute('aria-selected', active ? 'true' : 'false');
            });
        }
    };

    /* =====================================================
       NEXT & PREVIOUS
    ===================================================== */
    const nextSlide = () => {
        currentPage = (currentPage + 1) % getPageCount();
        updateSlider();
    };

    const previousSlide = () => {
        const pageCount = getPageCount();
        currentPage = (currentPage + pageCount - 1) % pageCount;
        updateSlider();
    };

    /* =====================================================
       AUTOPLAY
    ===================================================== */
    const startAutoSlide = () => {
        if (isReducedMotion() || autoSlideTimer || gesture) return;
        autoSlideTimer = setInterval(nextSlide, AUTOPLAY_INTERVAL);
    };

    const stopAutoSlide = () => {
        if (!autoSlideTimer) return;
        clearInterval(autoSlideTimer);
        autoSlideTimer = null;
    };

    const restartAutoSlide = () => {
        stopAutoSlide();
        startAutoSlide();
    };

    /* =====================================================
       BUTTON LISTENERS
    ===================================================== */
    prevBtn?.addEventListener('click', () => {
        previousSlide();
        restartAutoSlide();
    });

    nextBtn?.addEventListener('click', () => {
        nextSlide();
        restartAutoSlide();
    });

    /* =====================================================
       HOVER & FOCUS PAUSE
    ===================================================== */
    container.addEventListener('mouseenter', stopAutoSlide);
    container.addEventListener('mouseleave', startAutoSlide);
    container.addEventListener('focusin', stopAutoSlide);
    container.addEventListener('focusout', startAutoSlide);

    /* =====================================================
       RESIZE & ORIENTATION CHANGE
    ===================================================== */
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const newCardsPerView = getCardsPerView();
            if (newCardsPerView !== cardsPerView) {
                cardsPerView = newCardsPerView;
                currentPage = 0;
                createDots();
            }
            updateSlider(false);
        }, 150);
    });

    /* =====================================================
       POINTER SWIPE GESTURES
    ===================================================== */
    track.addEventListener('pointerdown', (event) => {
        if (!event.isPrimary || event.button !== 0 || gesture) return;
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

        const offset = Math.min(0, Math.max(-getMaxIndex() * getStep(), -getPageOffset() + deltaX));
        track.style.transition = 'none';
        track.style.transform = `translate3d(${offset}px, 0, 0)`;
    });

    const finishGesture = (event) => {
        if (event.pointerId !== gesture?.pointerId) return;
        const { dragging, startX } = gesture;
        const deltaX = event.clientX - startX;
        gesture = null;

        if (dragging) {
            suppressDragClick = event.type === 'pointerup';
            if (suppressDragClick && deltaX <= -SWIPE_THRESHOLD) {
                nextSlide();
            } else if (suppressDragClick && deltaX >= SWIPE_THRESHOLD) {
                previousSlide();
            } else {
                updateSlider();
            }
        }

        if (event.pointerType !== 'mouse' || !container.matches(':hover')) {
            startAutoSlide();
        }
    };

    window.addEventListener('pointerup', finishGesture);
    window.addEventListener('pointercancel', finishGesture);
    track.addEventListener('lostpointercapture', (event) => {
        if (event.target === track) finishGesture(event);
    });

    // Keep native image dragging and the follow-up click from interrupting a swipe.
    track.addEventListener('dragstart', (event) => event.preventDefault());
    track.addEventListener('click', (event) => {
        if (!suppressDragClick || event.detail === 0) return;
        suppressDragClick = false;
        event.preventDefault();
        event.stopPropagation();
    }, true);

    /* =====================================================
       INTERACTIVE LIGHTBOX MODAL PREVIEW
    ===================================================== */
    const openModal = (imgSrc, titleText) => {
        if (!modalBackdrop || !modalImg) return;
        modalImg.src = imgSrc;
        modalImg.alt = titleText || 'Certificate Image';
        if (modalTitle) modalTitle.textContent = titleText || '';
        modalBackdrop.classList.add('active');
        modalBackdrop.setAttribute('aria-hidden', 'false');
        stopAutoSlide();
    };

    const closeModal = () => {
        if (!modalBackdrop) return;
        modalBackdrop.classList.remove('active');
        modalBackdrop.setAttribute('aria-hidden', 'true');
        startAutoSlide();
    };

    document.querySelectorAll('.cert-media-preview').forEach((previewEl) => {
        previewEl.addEventListener('click', () => {
            const img = previewEl.querySelector('img');
            const card = previewEl.closest('.cert-card');
            const title = card?.querySelector('.cert-title')?.textContent || '';
            if (img) {
                openModal(img.src, title);
            }
        });
    });

    modalClose?.addEventListener('click', closeModal);

    modalBackdrop?.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) closeModal();
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalBackdrop?.classList.contains('active')) {
            closeModal();
        }
    });

    /* =====================================================
       INITIALIZE
    ===================================================== */
    cardsPerView = getCardsPerView();
    createDots();

    requestAnimationFrame(() => {
        updateSlider(false);
        startAutoSlide();
    });
};
