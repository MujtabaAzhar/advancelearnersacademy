// ============================================
// ADVANCE LEARNERS ACADEMY - JAVASCRIPT
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function () {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ============================================
    // STICKY HEADER ON SCROLL
    // ============================================
    const header = document.getElementById('header');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ============================================
    // ACTIVE NAV LINK ON SCROLL
    // ============================================
    const sections = document.querySelectorAll('section[id]');

    function highlightNavLink() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink?.classList.add('active');
            } else {
                navLink?.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // ============================================
    // HERO SLIDER
    // ============================================
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Remove active class from all slides and dots
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Wrap around if index is out of bounds
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // Add active class to current slide and dot
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    function stopSlideShow() {
        clearInterval(slideInterval);
    }

    // Event listeners for slider controls
    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            stopSlideShow();
            nextSlide();
            startSlideShow();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            stopSlideShow();
            prevSlide();
            startSlideShow();
        });
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function () {
            stopSlideShow();
            showSlide(index);
            startSlideShow();
        });
    });

    // Start automatic slideshow
    startSlideShow();

    // Pause slideshow on hover
    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) {
        heroSlider.addEventListener('mouseenter', stopSlideShow);
        heroSlider.addEventListener('mouseleave', startSlideShow);
    }

    // ============================================
    // FACULTY CAROUSEL
    // ============================================
    const facultyTrack = document.getElementById('facultyTrack');
    const facultyPrev = document.getElementById('facultyPrev');
    const facultyNext = document.getElementById('facultyNext');
    const facultyCards = document.querySelectorAll('.faculty-card');

    let facultyIndex = 0;
    const cardWidth = 320; // min-width of faculty card
    const gap = 24; // gap between cards
    const scrollAmount = cardWidth + gap;

    function updateFacultyCarousel() {
        if (facultyTrack) {
            const maxScroll = -(scrollAmount * (facultyCards.length - 3));
            const newPosition = -(facultyIndex * scrollAmount);

            // Prevent scrolling beyond limits
            if (newPosition < maxScroll) {
                facultyIndex = facultyCards.length - 3;
            } else if (newPosition > 0) {
                facultyIndex = 0;
            }

            facultyTrack.style.transform = `translateX(${-(facultyIndex * scrollAmount)}px)`;
        }
    }

    if (facultyNext) {
        facultyNext.addEventListener('click', function () {
            facultyIndex++;
            updateFacultyCarousel();
        });
    }

    if (facultyPrev) {
        facultyPrev.addEventListener('click', function () {
            facultyIndex--;
            updateFacultyCarousel();
        });
    }

    // Auto-scroll faculty carousel
    let facultyInterval = setInterval(function () {
        if (window.innerWidth > 968) { // Only auto-scroll on desktop
            facultyIndex++;
            if (facultyIndex >= facultyCards.length - 2) {
                facultyIndex = 0;
            }
            updateFacultyCarousel();
        }
    }, 4000);

    // Stop auto-scroll on hover
    const facultyCarousel = document.querySelector('.faculty-carousel');
    if (facultyCarousel) {
        facultyCarousel.addEventListener('mouseenter', function () {
            clearInterval(facultyInterval);
        });

        facultyCarousel.addEventListener('mouseleave', function () {
            facultyInterval = setInterval(function () {
                if (window.innerWidth > 968) {
                    facultyIndex++;
                    if (facultyIndex >= facultyCards.length - 2) {
                        facultyIndex = 0;
                    }
                    updateFacultyCarousel();
                }
            }, 4000);
        });
    }

    // ============================================
    // MOUSE DRAG FUNCTIONALITY FOR FACULTY CAROUSEL
    // ============================================
    if (facultyTrack) {
        let isDragging = false;
        let startX = 0;
        let scrollLeft = 0;
        let currentTranslate = 0;

        facultyTrack.style.cursor = 'grab';

        facultyTrack.addEventListener('mousedown', function (e) {
            isDragging = true;
            facultyTrack.style.cursor = 'grabbing';
            startX = e.pageX - facultyTrack.offsetLeft;
            scrollLeft = currentTranslate;

            // Stop auto-scroll while dragging
            clearInterval(facultyInterval);
        });

        facultyTrack.addEventListener('mousemove', function (e) {
            if (!isDragging) return;
            e.preventDefault();

            const x = e.pageX - facultyTrack.offsetLeft;
            const walk = (x - startX) * 1.5; // Multiply by 1.5 for faster scrolling
            currentTranslate = scrollLeft + walk;

            // Apply boundaries
            const maxScroll = -(scrollAmount * (facultyCards.length - 3));
            if (currentTranslate > 0) {
                currentTranslate = 0;
            } else if (currentTranslate < maxScroll) {
                currentTranslate = maxScroll;
            }

            facultyTrack.style.transform = `translateX(${currentTranslate}px)`;
        });

        facultyTrack.addEventListener('mouseup', function () {
            if (isDragging) {
                isDragging = false;
                facultyTrack.style.cursor = 'grab';

                // Snap to nearest card
                const nearestIndex = Math.round(-currentTranslate / scrollAmount);
                facultyIndex = nearestIndex;
                updateFacultyCarousel();
                currentTranslate = -(facultyIndex * scrollAmount);

                // Restart auto-scroll
                facultyInterval = setInterval(function () {
                    if (window.innerWidth > 968) {
                        facultyIndex++;
                        if (facultyIndex >= facultyCards.length - 2) {
                            facultyIndex = 0;
                        }
                        updateFacultyCarousel();
                        currentTranslate = -(facultyIndex * scrollAmount);
                    }
                }, 4000);
            }
        });

        facultyTrack.addEventListener('mouseleave', function () {
            if (isDragging) {
                isDragging = false;
                facultyTrack.style.cursor = 'grab';

                // Snap to nearest card
                const nearestIndex = Math.round(-currentTranslate / scrollAmount);
                facultyIndex = nearestIndex;
                updateFacultyCarousel();
                currentTranslate = -(facultyIndex * scrollAmount);
            }
        });

        // Prevent default drag behavior on images
        facultyTrack.addEventListener('dragstart', function (e) {
            e.preventDefault();
        });
    }

    // ============================================
    // SMOOTH SCROLL FOR NAVIGATION LINKS
    // ============================================
    const scrollLinks = document.querySelectorAll('a[href^="#"]');

    scrollLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Only prevent default for internal links
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);

                if (targetSection) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ============================================
    // CONTACT FORM VALIDATION & SUBMISSION
    // ============================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();

            // Basic validation
            if (!name || !email || !phone || !message) {
                alert('Please fill in all required fields.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Phone validation (basic)
            const phoneRegex = /^[0-9]{10}$/;
            const cleanPhone = phone.replace(/\D/g, '');
            if (cleanPhone.length < 10) {
                alert('Please enter a valid phone number.');
                return;
            }

            // Success message
            alert('Thank you for your message! We will get back to you soon.');

            // Reset form
            contactForm.reset();

            // In a real application, you would send this data to a server
            console.log('Form submitted:', { name, email, phone, message });
        });
    }

    // ============================================
    // SCROLL ANIMATIONS
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.about-card, .result-card, .faculty-card, .contact-item, .course-card, .mission-vision-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // ============================================
    // RESULT CARDS HOVER EFFECT
    // ============================================
    const resultCards = document.querySelectorAll('.result-card');

    resultCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // ============================================
    // WINDOW RESIZE HANDLER
    // ============================================
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            // Reset faculty carousel on resize
            facultyIndex = 0;
            updateFacultyCarousel();
        }, 250);
    });

    // ============================================
    // PERFORMANCE: LAZY LOAD IMAGES
    // ============================================
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }

    // ============================================
    // POPUP MODAL
    // ============================================
    const popupModal = document.getElementById('popupModal');
    const popupClose = document.getElementById('popupClose');
    const popupCTA = document.getElementById('popupCTA');

    // Show popup after 2 seconds on page load
    setTimeout(function () {
        if (popupModal) {
            popupModal.classList.add('active');
        }
    }, 2000);

    // Close popup when clicking close button
    if (popupClose) {
        popupClose.addEventListener('click', function () {
            popupModal.classList.remove('active');
        });
    }

    // Close popup when clicking CTA button
    if (popupCTA) {
        popupCTA.addEventListener('click', function () {
            popupModal.classList.remove('active');
        });
    }

    // Close popup when clicking outside the content
    if (popupModal) {
        popupModal.addEventListener('click', function (e) {
            if (e.target === popupModal) {
                popupModal.classList.remove('active');
            }
        });
    }

    // Close popup with Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && popupModal && popupModal.classList.contains('active')) {
            popupModal.classList.remove('active');
        }
    });

    // ============================================
    // CONSOLE MESSAGE
    // ============================================
    console.log('%c🎓 Advance Learners Academy', 'color: #1e40af; font-size: 20px; font-weight: bold;');
    console.log('%cWebsite loaded successfully!', 'color: #fbbf24; font-size: 14px;');
});
