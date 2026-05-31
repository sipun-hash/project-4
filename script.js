// Global error boundary for graceful degradation
window.onerror = function (msg, url, line, col, error) {
    console.error("Global error caught:", msg, "at", url, ":", line);
    // Don't show UI errors for simple scripts, but log them
    return false;
};

window.onunhandledrejection = function (event) {
    console.error("Unhandled promise rejection:", event.reason);
};

document.addEventListener('DOMContentLoaded', function () {
    // Modern Mobile Menu Logic
    const initMobileMenu = () => {
        const mobileMenuBtn = document.querySelector('.mobile-menu');
        const header = document.querySelector('header');
        if (!mobileMenuBtn) return;

        // Create the modern menu structure if it doesn't exist
        let mobileOverlay = document.querySelector('.mobile-nav-overlay');
        if (!mobileOverlay) {
            mobileOverlay = document.createElement('div');
            mobileOverlay.className = 'mobile-nav-overlay';
            mobileOverlay.innerHTML = `
                <div class="mobile-nav-close"><i class="fas fa-times"></i></div>
                <div class="mobile-nav-content">
                    <div class="mobile-nav-parallax-text">RESUME BUILDER</div>
                    <ul class="mobile-nav-links-list">
                        <li><a href="index.html">Home</a></li>
                        <li><a href="index.html#faq">FAQ</a></li>
                        <li><a href="privacy.html">Privacy Policy</a></li>
                    </ul>
                    <div class="mobile-nav-cta">
                        <a href="builder.html" class="btn btn-primary btn-large">Build Resume Now</a>
                    </div>
                </div>
                <div class="mobile-nav-footer">
                    <div class="mobile-nav-socials">
                        <a href="https://github.com/sipun-hash" target="_blank"><i class="fab fa-github"></i></a>
                        <a href="https://x.com/Sipun_cpun" target="_blank"><i class="fab fa-twitter"></i></a>
                        <a href="https://www.linkedin.com/in/sipun-pradhan-501959301?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://www.instagram.com/sipunpradhan.s?igsh=NHdtdW9iMm1pbmd5" target="_blank"><i class="fab fa-instagram"></i></a>
                    </div>
                    <p style="font-size: 0.8rem; color: #94a3b8;">&copy; 2026 ResumeBuilder</p>
                </div>
            `;
            document.body.appendChild(mobileOverlay);

            // Close button event
            const closeBtn = mobileOverlay.querySelector('.mobile-nav-close');
            closeBtn.addEventListener('click', () => {
                mobileOverlay.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });

            // Close when clicking a nav link (but not social links)
            const links = mobileOverlay.querySelectorAll('.mobile-nav-links-list a, .mobile-nav-cta a');
            links.forEach(link => {
                link.addEventListener('click', () => {
                    mobileOverlay.classList.remove('active');
                    document.body.classList.remove('no-scroll');
                });
            });
        }

        // Open menu event
        mobileMenuBtn.addEventListener('click', () => {
            mobileOverlay.classList.add('active');
            document.body.classList.add('no-scroll');

            // Re-trigger parallax animation restart if needed
            const parallaxText = mobileOverlay.querySelector('.mobile-nav-parallax-text');
            parallaxText.style.animation = 'none';
            parallaxText.offsetHeight; /* trigger reflow */
            parallaxText.style.animation = null;
        });

        // Header scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    };

    initMobileMenu();


    // Templates Slider
    const templatesSlider = document.querySelector('.templates-slider');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (templatesSlider && prevBtn && nextBtn) {
        const slideWidth = 330; // Width of template card + gap

        prevBtn.addEventListener('click', function () {
            templatesSlider.scrollBy({
                left: -slideWidth,
                behavior: 'smooth'
            });
        });

        nextBtn.addEventListener('click', function () {
            templatesSlider.scrollBy({
                left: slideWidth,
                behavior: 'smooth'
            });
        });
    }

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href !== '#') {
                e.preventDefault();

                const targetElement = document.querySelector(href);

                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });




    /*
    // Contact form submission handler
    document.addEventListener('DOMContentLoaded', function () {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', async function (e) {
                e.preventDefault();

                const submitBtn = document.getElementById('submitBtn');
                const spinner = submitBtn.querySelector('.loading-spinner');
                const btnText = submitBtn.querySelector('span');
                const formStatus = document.getElementById('formStatus');

                // Show loading state
                submitBtn.disabled = true;
                spinner.style.display = 'inline-block';
                btnText.textContent = 'Sending...';
                formStatus.style.display = 'none';

                try {
                    const response = await fetch('https://api.web3forms.com/submit', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({
                            access_key: 'f1940390-4dd6-4c81-8ab2-ca54c1698d54',
                            name: document.getElementById('name').value,
                            email: document.getElementById('email').value,
                            subject: document.getElementById('subject').value,
                            message: document.getElementById('message').value
                        })
                    });

                    const result = await response.json();

                    if (result.success) {
                        formStatus.className = 'success';
                        formStatus.textContent = 'Thank you! Your message has been sent successfully.';
                        this.reset();
                    } else {
                        throw new Error(result.message);
                    }
                } catch (error) {
                    formStatus.className = 'error';
                    formStatus.textContent = 'Oops! There was a problem sending your message. Please try again.';
                } finally {
                    // Reset button state
                    submitBtn.disabled = false;
                    spinner.style.display = 'none';
                    btnText.textContent = 'Send Message';
                    formStatus.style.display = 'block';
                }
            });
        }
    });
    */



    // Scroll to Top Logic
    const initScrollToTop = () => {
        const scrollBtn = document.querySelector('.scroll-to-top');
        if (!scrollBtn) {
            const btn = document.createElement('div');
            btn.className = 'scroll-to-top';
            btn.innerHTML = '<i></i>';
            btn.setAttribute('onclick', 'scrollToTop()');
            document.body.appendChild(btn);
        }

        window.addEventListener('scroll', () => {
            const scrollBtn = document.querySelector('.scroll-to-top');
            if (scrollBtn) {
                if (window.scrollY > 300) {
                    scrollBtn.classList.add('visible');
                } else {
                    scrollBtn.classList.remove('visible');
                }

                // Bottom of page detection for animation
                const isBottom = (window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50;
                if (isBottom) {
                    scrollBtn.classList.add('at-bottom');
                } else {
                    scrollBtn.classList.remove('at-bottom');
                }
            }
        });
    };

    window.scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    initScrollToTop();

    // Animate elements on scroll
    const animateOnScroll = function () {
        const elements = document.querySelectorAll('.feature-card, .template-card, .faq-item, .footer-column, .reveal, .reveal-left, .reveal-right, footer');

        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementPosition < windowHeight * 0.9) {
                element.classList.add('animate');
            }
        });
    };

    // Run animation on page load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);

    // Register Service Worker for PWA
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            // Skip registration on localhost to avoid development caching issues
            const isLocalhost = Boolean(
                window.location.hostname === 'localhost' ||
                window.location.hostname === '[::1]' ||
                window.location.hostname.match(
                    /^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/
                )
            );

            if (isLocalhost) {
                console.log('Skipping Service Worker registration on localhost');
                // Unregister existing service workers to clear cache
                navigator.serviceWorker.getRegistrations().then(registrations => {
                    for (let registration of registrations) {
                        registration.unregister();
                        console.log('Existing SW unregistered for development');
                    }
                });
                return;
            }

            navigator.serviceWorker.register('./sw.js')
                .then(registration => {
                    console.log('SW registered: ', registration);
                })
                .catch(registrationError => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }
});