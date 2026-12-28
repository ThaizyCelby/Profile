(function () {
    'use strict';

    // ---------- Mobile navigation ----------
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const navLinkEls = document.querySelectorAll('.nav-link');

    function closeMobileNav() {
        if (!navLinks) return;
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    }

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            const isOpen = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    navLinkEls.forEach(function (link) {
        link.addEventListener('click', function () {
            closeMobileNav();
        });
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeMobileNav();
    });

    document.addEventListener('click', function (e) {
        if (
            navLinks &&
            navLinks.classList.contains('open') &&
            !navLinks.contains(e.target) &&
            !navToggle.contains(e.target)
        ) {
            closeMobileNav();
        }
    });

    // ---------- Active nav link on scroll ----------
    const sections = document.querySelectorAll('.page-section[id]');
    const navMap = {};

    navLinkEls.forEach(function (link) {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            navMap[href.slice(1)] = link;
        }
    });

    if ('IntersectionObserver' in window && sections.length) {
        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.id;
                    navLinkEls.forEach(function (l) {
                        l.classList.remove('active');
                    });
                    if (navMap[id]) navMap[id].classList.add('active');
                });
            },
            { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
        );

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }

    // ---------- Back to top ----------
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener(
            'scroll',
            function () {
                if (window.scrollY > 400) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            },
            { passive: true }
        );

        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---------- Footer year ----------
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ---------- Contact form validation & send ----------
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const formActions = document.getElementById('formActions');
    const formStatus = document.getElementById('formStatus');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const emailBtn = document.getElementById('emailBtn');

    const WHATSAPP_NUMBER = '27728672014';
    const CONTACT_EMAIL = 'Givenyprincey2027@gmail.com';

    function setError(el, message) {
        if (el) el.textContent = message;
    }

    function clearErrors() {
        setError(nameError, '');
        setError(emailError, '');
        setError(messageError, '');
    }

    function isValidEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function validateForm() {
        clearErrors();
        let valid = true;

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        if (name.length < 2) {
            setError(nameError, 'Please enter your name.');
            valid = false;
        }

        if (!isValidEmail(email)) {
            setError(emailError, 'Please enter a valid email address.');
            valid = false;
        }

        if (message.length < 10) {
            setError(messageError, 'Please include a message of at least 10 characters.');
            valid = false;
        }

        return valid;
    }

    function buildMessageBody() {
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim() || 'Portfolio enquiry';
        const message = messageInput.value.trim();

        return (
            'Name: ' + name + '\n' +
            'Email: ' + email + '\n' +
            'Subject: ' + subject + '\n\n' +
            message
        );
    }

    function updateFormActions() {
        if (!formActions) return;
        if (validateForm()) {
            formActions.hidden = false;
        } else {
            formActions.hidden = true;
        }
    }

    [nameInput, emailInput, messageInput].forEach(function (input) {
        if (!input) return;
        input.addEventListener('input', updateFormActions);
    });

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            updateFormActions();
        });
    }

    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function () {
            if (!validateForm()) return;
            const body = buildMessageBody();
            const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(body);
            window.open(url, '_blank', 'noopener');
            if (formStatus) formStatus.textContent = 'Opening WhatsApp with your message…';
        });
    }

    if (emailBtn) {
        emailBtn.addEventListener('click', function () {
            if (!validateForm()) return;
            const subject = subjectInput.value.trim() || 'Portfolio enquiry';
            const body = buildMessageBody();
            const url =
                'mailto:' + CONTACT_EMAIL +
                '?subject=' + encodeURIComponent(subject) +
                '&body=' + encodeURIComponent(body);
            window.location.href = url;
            if (formStatus) formStatus.textContent = 'Opening your email client…';
        });
    }

    // ---------- AOS ----------
    if (window.AOS) {
        window.AOS.init({
            duration: 600,
            once: true,
            offset: 60,
            easing: 'ease-out-cubic'
        });
    }
})();
