/**
 * Mobile Menu JavaScript for CREO Website
 * Handles hamburger menu toggle, animations, and mobile navigation
 */
(function() {
    'use strict';

    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {
        initializeMobileMenu();
        initializeScrollEffects();
        initializeTouchEvents();
    });

    function initializeMobileMenu() {
        const hamburgerMenu = document.getElementById('hamburgerMenu');
        const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
        const mobileBackdrop = document.getElementById('mobileBackdrop');
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        const body = document.body;

        // Check if elements exist
        if (!hamburgerMenu || !mobileMenuOverlay || !mobileBackdrop) {
            console.warn('Mobile menu elements not found');
            return;
        }

        // Hamburger menu click handler
        hamburgerMenu.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleMobileMenu();
        });

        // Backdrop click handler
        mobileBackdrop.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
        });

        // ESC key handler
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenuOverlay.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        // Mobile nav links click handler
        mobileNavLinks.forEach(function(link) {
            link.addEventListener('click', function(e) {
                // Remove active class from all links
                mobileNavLinks.forEach(function(navLink) {
                    navLink.classList.remove('active');
                });
                
                // Add active class to clicked link
                this.classList.add('active');
                
                // Close menu after a short delay for better UX
                setTimeout(function() {
                    closeMobileMenu();
                }, 300);
            });
        });

        // Prevent menu close when clicking inside the menu
        mobileMenuOverlay.addEventListener('click', function(e) {
            e.stopPropagation();
        });

        // Touch swipe to close menu
        let startX = null;
        let startY = null;

        mobileMenuOverlay.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });

        mobileMenuOverlay.addEventListener('touchmove', function(e) {
            if (!startX || !startY) return;

            let currentX = e.touches[0].clientX;
            let currentY = e.touches[0].clientY;
            let diffX = startX - currentX;
            let diffY = startY - currentY;

            // Check if it's a horizontal swipe to the right
            if (Math.abs(diffX) > Math.abs(diffY) && diffX < -50) {
                closeMobileMenu();
            }
        }, { passive: true });

        function toggleMobileMenu() {
            const isActive = mobileMenuOverlay.classList.contains('active');
            
            if (isActive) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        }

        function openMobileMenu() {
            const animatedIcon = hamburgerMenu.querySelector('.animated-icon1');
            
            // Store current scroll position
            const scrollY = window.scrollY;
            
            hamburgerMenu.classList.add('active');
            if (animatedIcon) {
                animatedIcon.classList.add('open');
            }
            mobileMenuOverlay.classList.add('active');
            mobileBackdrop.classList.add('active');
            
            // Prevent background scroll while keeping menu scrollable
            body.style.position = 'fixed';
            body.style.top = `-${scrollY}px`;
            body.style.width = '100%';
            body.style.overflow = 'hidden';
            
            // Store scroll position for restoration
            body.setAttribute('data-scroll-y', scrollY);
            
            // Add smooth animation class
            mobileMenuOverlay.style.transition = 'right 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            // Focus management for accessibility
            setTimeout(function() {
                const firstNavLink = mobileMenuOverlay.querySelector('.mobile-nav-link');
                if (firstNavLink) {
                    firstNavLink.focus();
                }
            }, 400);

            // Add opened class to track state
            document.documentElement.classList.add('mobile-menu-opened');
            
            // Prevent scroll on backdrop and outside menu
            preventBackgroundScroll();
        }

        function closeMobileMenu() {
            const animatedIcon = hamburgerMenu.querySelector('.animated-icon1');
            
            hamburgerMenu.classList.remove('active');
            if (animatedIcon) {
                animatedIcon.classList.remove('open');
            }
            mobileMenuOverlay.classList.remove('active');
            mobileBackdrop.classList.remove('active');
            
            // Restore scroll position and body styling
            const scrollY = body.getAttribute('data-scroll-y');
            body.style.position = '';
            body.style.top = '';
            body.style.width = '';
            body.style.overflow = '';
            
            if (scrollY) {
                window.scrollTo(0, parseInt(scrollY, 10));
                body.removeAttribute('data-scroll-y');
            }
            
            // Remove opened class
            document.documentElement.classList.remove('mobile-menu-opened');
            
            // Return focus to hamburger menu
            setTimeout(function() {
                hamburgerMenu.focus();
            }, 400);
        }

        // Expose functions globally for external use
        window.mobileMenu = {
            open: openMobileMenu,
            close: closeMobileMenu,
            toggle: toggleMobileMenu
        };
        
        // Function to prevent background scroll while allowing menu scroll
        function preventBackgroundScroll() {
            // Prevent touch events on body and backdrop from scrolling background
            const preventScroll = function(e) {
                if (!mobileMenuOverlay.contains(e.target)) {
                    e.preventDefault();
                }
            };
            
            // Add touch event listeners to prevent background scroll
            document.addEventListener('touchmove', preventScroll, { passive: false });
            
            // Store the function to remove it later
            body.setAttribute('data-prevent-scroll', 'true');
            body.preventScrollFunction = preventScroll;
        }
        
        // Function to restore background scroll
        function restoreBackgroundScroll() {
            if (body.preventScrollFunction) {
                document.removeEventListener('touchmove', body.preventScrollFunction);
                body.removeAttribute('data-prevent-scroll');
                delete body.preventScrollFunction;
            }
        }
        
        // Update close function to restore scroll
        const originalClose = closeMobileMenu;
        closeMobileMenu = function() {
            restoreBackgroundScroll();
            originalClose();
        };
    }

    function initializeScrollEffects() {
        const mobileHeader = document.querySelector('.mobile-header');
        if (!mobileHeader) return;

        let lastScrollTop = 0;
        let scrollTimeout;

        window.addEventListener('scroll', function() {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(function() {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                
                // Add/remove scrolled class for styling
                if (scrollTop > 50) {
                    mobileHeader.classList.add('scrolled');
                } else {
                    mobileHeader.classList.remove('scrolled');
                }

                // Hide/show header on scroll (optional)
                if (scrollTop > lastScrollTop && scrollTop > 200) {
                    // Scrolling down
                    mobileHeader.style.transform = 'translateY(-100%)';
                } else {
                    // Scrolling up
                    mobileHeader.style.transform = 'translateY(0)';
                }
                
                lastScrollTop = scrollTop;
            }, 10);
        }, { passive: true });
    }

    function initializeTouchEvents() {
        // Improve touch responsiveness on mobile devices
        const interactiveElements = document.querySelectorAll('.mobile-nav-link, .hamburger-menu, .mobile-social-link');
        
        interactiveElements.forEach(function(element) {
            // Add touch feedback
            element.addEventListener('touchstart', function() {
                this.style.opacity = '0.7';
            }, { passive: true });
            
            element.addEventListener('touchend', function() {
                this.style.opacity = '';
            }, { passive: true });
            
            element.addEventListener('touchcancel', function() {
                this.style.opacity = '';
            }, { passive: true });
        });
    }

    // Handle orientation change
    window.addEventListener('orientationchange', function() {
        // Close mobile menu on orientation change
        if (window.mobileMenu && document.documentElement.classList.contains('mobile-menu-opened')) {
            setTimeout(function() {
                window.mobileMenu.close();
            }, 100);
        }
    });

    // Handle resize events
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            // Close mobile menu if screen becomes too wide
            if (window.innerWidth > 768 && window.mobileMenu && document.documentElement.classList.contains('mobile-menu-opened')) {
                window.mobileMenu.close();
            }
        }, 250);
    });

})();

// Additional utility functions
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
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

// Smooth scroll utility for mobile navigation
function smoothScrollTo(target, duration = 800) {
    const targetElement = document.querySelector(target);
    if (!targetElement) return;

    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}
