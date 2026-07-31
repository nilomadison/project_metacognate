/* ============================================
   METACOGNATE — Main Orchestrator
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initIntroOverlay();
    initNav();
    initScrollAnimations();
    initAutopilotEasterEgg();
    initDossierLinks();
    initArchives();
    initExploitSim();
    initDebateSim();
    initBlindProtocol();
});

// ---- Intro Overlay ----
function initIntroOverlay() {
    const overlay = document.getElementById('intro-overlay');
    const enterBtn = document.getElementById('intro-enter');

    // No overlay to wait for — run the hero animation right away
    if (!overlay || !enterBtn || !overlay.classList.contains('active')) {
        startTypingEffect();
        return;
    }

    // Lock scroll while overlay is active
    document.body.classList.add('intro-locked');
    enterBtn.focus();

    let dismissed = false;

    function dismiss() {
        if (dismissed) return;
        dismissed = true;

        overlay.classList.remove('active');
        document.body.classList.remove('intro-locked');

        // Remove from DOM after fade-out transition
        overlay.addEventListener('transitionend', () => {
            overlay.remove();
        }, { once: true });

        document.removeEventListener('keydown', onKeydown);

        // Start the headline typing only once the user can actually see it
        startTypingEffect();
    }

    function onKeydown(e) {
        if (e.key === 'Escape') {
            dismiss();
        } else if (e.key === 'Tab') {
            // The overlay has a single focusable element — keep focus on it
            e.preventDefault();
            enterBtn.focus();
        }
    }

    enterBtn.addEventListener('click', dismiss);
    document.addEventListener('keydown', onKeydown);
}

// ---- Hero Typing Effect ----
function startTypingEffect() {
    const el = document.getElementById('hero-typed');
    if (!el || el.dataset.typed) return;
    el.dataset.typed = 'true';

    const text = 'YOU MIGHT BE A METACOGNATE';

    if (window.REDUCED_MOTION) {
        el.textContent = text;
        return;
    }

    let i = 0;

    function type() {
        el.textContent = text.substring(0, i);
        i++;
        if (i <= text.length) setTimeout(type, 55);
    }

    // Small delay before starting
    setTimeout(type, 400);
}

// ---- Navigation ----
function initNav() {
    // Mobile toggle
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');

    if (toggle && links) {
        toggle.addEventListener('click', () => {
            const isOpen = links.classList.toggle('open');
            toggle.setAttribute('aria-expanded', isOpen);
            toggle.textContent = isOpen ? '✕' : '☰';
        });

        // Close mobile nav on link click
        links.querySelectorAll('.site-nav__link').forEach(link => {
            link.addEventListener('click', () => {
                links.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.textContent = '☰';
            });
        });
    }

    // Active link tracking
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.site-nav__link');

    // Sections without their own nav entry highlight another section's link
    // (all three training modules share the "Training" item)
    const NAV_ALIAS = {
        'sim-debate': 'sim-exploit',
        'blind-protocol': 'sim-exploit'
    };

    const observerOptions = {
        rootMargin: '-20% 0px -75% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                const targetId = NAV_ALIAS[id] || id;
                const hasMatch = Array.from(navLinks)
                    .some(link => link.getAttribute('href') === `#${targetId}`);
                navLinks.forEach(link => {
                    link.classList.toggle('active', hasMatch && link.getAttribute('href') === `#${targetId}`);
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

// ---- Scroll Fade-in Animations ----
function initScrollAnimations() {
    const elements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

// ---- Dossier deep-links (field guide chips + sim reveals) ----
function initDossierLinks() {
    document.addEventListener('click', e => {
        const link = e.target.closest('[data-archive]');
        if (!link) return;
        openArchiveModal(link.dataset.archive);
    });
}

// ---- "Remain on Autopilot" Easter Egg ----
function initAutopilotEasterEgg() {
    const btn = document.getElementById('cta-autopilot');
    if (!btn) return;

    const messages = [
        'Ah. Blissful ignorance mode: engaged.',
        'Critical thinking module politely excusing itself.',
        'You won\'t notice that ad targeting you right now.',
        '*The UX team sends their thanks.*',
        '…just kidding. You\'re still here. You noticed.'
    ];

    let clickCount = 0;

    btn.addEventListener('click', e => {
        e.preventDefault();

        if (clickCount < messages.length) {
            btn.textContent = messages[clickCount];
            clickCount++;

            if (clickCount === messages.length) {
                setTimeout(() => {
                    btn.textContent = 'Nah, I\'m Normal';
                    clickCount = 0;
                    // "You noticed" → land on the section that explains what that means
                    document.getElementById('the-awakening').scrollIntoView({
                        behavior: window.REDUCED_MOTION ? 'auto' : 'smooth'
                    });
                }, 2000);
            }
        }
    });
}
