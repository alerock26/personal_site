/**
 * main.js — Personal Site Interactions
 *
 * Responsibilities:
 *  - Navbar scroll state & mobile toggle
 *  - Hero typing animation
 *  - Scroll-triggered fade-in for sections
 *  - Active nav link highlight on scroll
 *  - Footer year injection
 *  - Contact form visual feedback
 */

(function () {
    'use strict';

    // =========================================================
    // HELPERS
    // =========================================================

    /**
     * Runs a callback once the DOM is fully parsed.
     * Handles both early and late script execution.
     */
    function ready(fn) {
        if (document.readyState !== 'loading') {
            fn();
        } else {
            document.addEventListener('DOMContentLoaded', fn);
        }
    }

    // =========================================================
    // NAVBAR — scroll state & mobile toggle
    // =========================================================

    function initNavbar() {
        const navbar = document.getElementById('navbar');
        const navToggle = document.getElementById('navToggle');
        const navLinks = document.getElementById('navLinks');

        if (!navbar) return;

        // Add .scrolled class when page is scrolled past 40px
        window.addEventListener('scroll', function () {
            navbar.classList.toggle('scrolled', window.scrollY > 40);
        }, { passive: true });

        // Mobile hamburger toggle
        if (navToggle && navLinks) {
            navToggle.addEventListener('click', function () {
                const isOpen = navLinks.classList.toggle('open');
                navToggle.setAttribute('aria-expanded', isOpen);
            });

            // Close mobile menu when a link is clicked
            navLinks.querySelectorAll('a').forEach(function (link) {
                link.addEventListener('click', function () {
                    navLinks.classList.remove('open');
                    navToggle.setAttribute('aria-expanded', false);
                });
            });
        }
    }

    // =========================================================
    // ACTIVE NAV LINK — highlight on scroll
    // =========================================================

    function initActiveNavLinks() {
        const sections = document.querySelectorAll('section[id]');
        const navAnchors = document.querySelectorAll('#navLinks a[href^="#"]');

        if (!sections.length || !navAnchors.length) return;

        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        navAnchors.forEach(function (a) {
                            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
                        });
                    }
                });
            },
            { rootMargin: '-40% 0px -55% 0px' }
        );

        sections.forEach(function (s) { observer.observe(s); });
    }

    // =========================================================
    // TYPING ANIMATION — hero tagline
    // =========================================================

    function initTypingAnimation() {
        const target = document.getElementById('typingTarget');
        if (!target) return;

        const text = '20+ years of keeping infrastructure reliable, secure, and ahead of the curve.';
        const speed = 32; // ms per character
        // Wait a beat before starting so the page has rendered
        const startDelay = 800;

        let index = 0;

        function typeNextChar() {
            if (index < text.length) {
                target.textContent += text.charAt(index);
                index++;
                setTimeout(typeNextChar, speed);
            } else {
                // Remove the blinking right border when typing is done
                target.classList.add('done');
            }
        }

        setTimeout(typeNextChar, startDelay);
    }

    // =========================================================
    // SCROLL FADE-IN — reveal sections on scroll
    // =========================================================

    function initFadeInSections() {
        const elements = document.querySelectorAll('.fade-in-section');
        if (!elements.length) return;

        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        // Stop observing once visible — no need to re-animate
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08 }
        );

        elements.forEach(function (el) { observer.observe(el); });
    }

    // =========================================================
    // FOOTER YEAR — keep copyright current automatically
    // =========================================================

    function initFooterYear() {
        const el = document.getElementById('footerYear');
        if (el) {
            el.textContent = new Date().getFullYear();
        }
    }

    // =========================================================
    // CONTACT FORM — visual-only feedback
    // =========================================================

    function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const btn = form.querySelector('button[type="submit"]');
            const btnText = btn.querySelector('.btn-text');
            if (!btn || !btnText) return;

            // Validate: check all required fields have values
            const inputs = form.querySelectorAll('[required]');
            let isValid = true;

            inputs.forEach(function (input) {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ff4444';
                    input.addEventListener('input', function () {
                        input.style.borderColor = '';
                    }, { once: true });
                }
            });

            if (!isValid) return;

            // Visual success feedback
            btn.disabled = true;
            btnText.textContent = 'Message Sent!';
            btn.style.background = 'transparent';
            btn.style.color = 'var(--accent)';
            btn.style.borderColor = 'var(--accent)';

            // Reset after 3 seconds
            setTimeout(function () {
                btn.disabled = false;
                btnText.textContent = 'Send Message';
                btn.style.background = '';
                btn.style.color = '';
                btn.style.borderColor = '';
                form.reset();
            }, 3000);
        });
    }

    // =========================================================
    // BOOT
    // =========================================================

    ready(function () {
        initNavbar();
        initActiveNavLinks();
        initTypingAnimation();
        initFadeInSections();
        initFooterYear();
        initContactForm();
    });

})();
