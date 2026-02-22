/* ============================================
   METACOGNATE — Main Orchestrator
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initIntroOverlay();
    initTypingEffect();
    initNav();
    initScrollAnimations();
    initAutopilotEasterEgg();
    initArchives();
    initExploitSim();
    initDebateSim();
    initBlindProtocol();
});

// ---- Intro Overlay ----
function initIntroOverlay() {
    const overlay = document.getElementById('intro-overlay');
    const enterBtn = document.getElementById('intro-enter');
    if (!overlay || !enterBtn) return;

    // Lock scroll while overlay is active
    document.body.classList.add('intro-locked');

    enterBtn.addEventListener('click', () => {
        overlay.classList.remove('active');
        document.body.classList.remove('intro-locked');

        // Remove from DOM after fade-out transition
        overlay.addEventListener('transitionend', () => {
            overlay.remove();
        }, { once: true });
    });
}

// ---- Hero Typing Effect ----
function initTypingEffect() {
    const el = document.getElementById('hero-typed');
    if (!el) return;

    const text = 'YOU MIGHT BE A METACOGNATE';
    let i = 0;

    function type() {
        if (i <= text.length) {
            el.textContent = text.substring(0, i);
            i++;
            setTimeout(type, 55);
        }
    }

    // Small delay before starting
    setTimeout(type, 600);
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

    const observerOptions = {
        rootMargin: '-20% 0px -75% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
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
                    // Then scroll to content
                    document.getElementById('what-is-this').scrollIntoView({ behavior: 'smooth' });
                }, 2000);
            }
        }
    });
}
