/* ========================================
   KCSCD Website - Custom JavaScript
   Modern Interactions & Animations
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {

    // ========================================
    // SCROLL ANIMATIONS
    // ========================================

    /**
     * Intersection Observer for scroll-triggered animations
     * Observes elements with [data-animate] attribute
     */
    const animateOnScroll = () => {
        const animatedElements = document.querySelectorAll('[data-animate]');

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Optional: Unobserve after animation (comment out for repeat animations)
                    // observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    };

    // Initialize scroll animations
    animateOnScroll();


    // ========================================
    // ACTIVE NAVIGATION HIGHLIGHTING
    // ========================================

    /**
     * Updates active navigation link based on current page
     */
    const updateActiveNav = () => {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.uk-navbar-nav li');

        navLinks.forEach(li => {
            const link = li.querySelector('a');
            if (link) {
                const href = link.getAttribute('href');
                if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                    li.classList.add('uk-active');
                } else {
                    li.classList.remove('uk-active');
                }
            }
        });

        // Update mobile nav as well
        const mobileNavLinks = document.querySelectorAll('#offcanvas-nav .uk-nav li');
        mobileNavLinks.forEach(li => {
            const link = li.querySelector('a');
            if (link) {
                const href = link.getAttribute('href');
                if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                    li.classList.add('uk-active');
                } else {
                    li.classList.remove('uk-active');
                }
            }
        });
    };

    // Initialize active nav on page load
    updateActiveNav();


    // ========================================
    // SMOOTH SCROLLING FOR ANCHOR LINKS
    // ========================================

    /**
     * Enables smooth scrolling for internal anchor links
     */
    const smoothScroll = () => {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');

        anchorLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');

                // Ignore UIkit toggle links and empty anchors
                if (href === '#' || this.hasAttribute('uk-toggle') || this.hasAttribute('uk-scroll')) {
                    return;
                }

                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    e.preventDefault();

                    // Close mobile menu if open
                    UIkit.offcanvas('#offcanvas-nav').hide();

                    // Smooth scroll to target
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });

                    // Update URL without jumping
                    if (history.pushState) {
                        history.pushState(null, null, href);
                    }
                }
            });
        });
    };

    // Initialize smooth scrolling
    smoothScroll();


    // ========================================
    // HERO SCROLL INDICATOR
    // ========================================

    /**
     * Scrolls to next section when hero scroll indicator is clicked
     */
    const heroScrollIndicator = document.querySelector('.hero-scroll-indicator');
    if (heroScrollIndicator) {
        heroScrollIndicator.addEventListener('click', function() {
            const heroSection = document.querySelector('.hero-section');
            if (heroSection) {
                const nextSection = heroSection.nextElementSibling;
                if (nextSection) {
                    nextSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    }


    // ========================================
    // CONTACT FORM HANDLING
    // ========================================

    /**
     * Handles contact form submission
     */
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const subject = document.getElementById('form-subject').value;
            const message = document.getElementById('form-message').value;

            // Basic validation
            if (!name || !email || !subject || !message) {
                UIkit.notification({
                    message: 'Please fill in all fields',
                    status: 'warning',
                    pos: 'top-center',
                    timeout: 3000
                });
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                UIkit.notification({
                    message: 'Please enter a valid email address',
                    status: 'warning',
                    pos: 'top-center',
                    timeout: 3000
                });
                return;
            }

            // Simulate form submission
            // In a real application, this would send data to a server
            setTimeout(() => {
                // Show success message
                if (formSuccess) {
                    formSuccess.removeAttribute('hidden');
                    formSuccess.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest'
                    });
                }

                UIkit.notification({
                    message: 'Message sent successfully!',
                    status: 'success',
                    pos: 'top-center',
                    timeout: 4000
                });

                // Reset form
                contactForm.reset();

                // Hide success message after 10 seconds
                setTimeout(() => {
                    if (formSuccess) {
                        formSuccess.setAttribute('hidden', 'hidden');
                    }
                }, 10000);
            }, 1000);
        });
    }


    // ========================================
    // NAVBAR TRANSPARENCY ON SCROLL
    // ========================================

    /**
     * Adds shadow to navbar when scrolling
     */
    let lastScrollTop = 0;
    const navbar = document.querySelector('.uk-navbar-container');

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 100) {
            if (navbar) {
                navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
            }
        } else {
            if (navbar) {
                navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
            }
        }

        lastScrollTop = scrollTop;
    });


    // ========================================
    // BUTTON RIPPLE EFFECT
    // ========================================

    /**
     * Creates ripple effect on buttons
     */
    const createRipple = (event) => {
        const button = event.currentTarget;

        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
        circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
        circle.classList.add('ripple');

        const ripple = button.getElementsByClassName('ripple')[0];

        if (ripple) {
            ripple.remove();
        }

        button.appendChild(circle);
    };

    const buttons = document.querySelectorAll('.uk-button, .cta-button');
    buttons.forEach(button => {
        button.addEventListener('click', createRipple);
    });


    // ========================================
    // LAZY LOADING FOR IMAGES
    // ========================================

    /**
     * Lazy loads images as they come into viewport
     */
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');

                    if (src) {
                        img.setAttribute('src', src);
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                }
            });
        });

        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => imageObserver.observe(img));
    }


    // ========================================
    // ACCORDION AUTO-SCROLL
    // ========================================

    /**
     * Scrolls to accordion item when opened
     */
    const accordions = document.querySelectorAll('[uk-accordion]');

    accordions.forEach(accordion => {
        UIkit.util.on(accordion, 'shown', function(e) {
            const activeItem = e.target;

            setTimeout(() => {
                activeItem.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest'
                });
            }, 100);
        });
    });


    // ========================================
    // BACK TO TOP BUTTON
    // ========================================

    /**
     * Shows/hides back to top button based on scroll position
     */
    const createBackToTop = () => {
        // Check if button already exists
        if (document.getElementById('back-to-top')) {
            return;
        }

        const backToTopButton = document.createElement('button');
        backToTopButton.id = 'back-to-top';
        backToTopButton.innerHTML = '<span uk-icon="icon: chevron-up; ratio: 1.5"></span>';
        backToTopButton.setAttribute('uk-totop', '');
        backToTopButton.setAttribute('uk-scroll', '');
        backToTopButton.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            z-index: 1000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            background: #A11212;
            color: white;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            cursor: pointer;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        `;

        document.body.appendChild(backToTopButton);

        // Show/hide on scroll
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopButton.style.opacity = '1';
                backToTopButton.style.visibility = 'visible';
            } else {
                backToTopButton.style.opacity = '0';
                backToTopButton.style.visibility = 'hidden';
            }
        });

        // Scroll to top on click
        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    };

    // Initialize back to top button
    createBackToTop();


    // ========================================
    // STATS COUNTER ANIMATION
    // ========================================

    /**
     * Animates numbers in stat sections
     */
    const animateValue = (element, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.textContent = end;
            }
        };
        window.requestAnimationFrame(step);
    };

    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const text = entry.target.textContent;
                const number = parseInt(text.replace(/\D/g, ''));

                if (!isNaN(number)) {
                    entry.target.textContent = '0';
                    animateValue(entry.target, 0, number, 2000);
                    entry.target.classList.add('counted');
                }
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });


    // ========================================
    // PRELOADER (Optional)
    // ========================================

    /**
     * Hides preloader when page is fully loaded
     */
    window.addEventListener('load', function() {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 300);
            }, 500);
        }
    });


    // ========================================
    // CONSOLE MESSAGE
    // ========================================

    console.log('%cKCSCD Website', 'color: #A11212; font-size: 24px; font-weight: bold;');
    console.log('%cKumasi Center for Sickle Cell Disease', 'color: #666; font-size: 14px;');
    console.log('%cImproving quality of life through advocacy, research, and comprehensive care.', 'color: #999; font-size: 12px;');

});


// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Debounce function for performance optimization
 */
function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

/**
 * Throttle function for performance optimization
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}


// ========================================
// ACCESSIBILITY ENHANCEMENTS
// ========================================

/**
 * Skip to main content functionality
 */
document.addEventListener('keydown', function(e) {
    // Skip to main content on '/' key
    if (e.key === '/' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        const main = document.querySelector('main') || document.querySelector('.uk-section');
        if (main) {
            main.focus();
            main.scrollIntoView({ behavior: 'smooth' });
        }
    }
});


// ========================================
// PERFORMANCE MONITORING
// ========================================

/**
 * Log page load performance
 */
if (window.performance) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log('Page Load Time: ' + pageLoadTime + 'ms');
        }, 0);
    });
}
