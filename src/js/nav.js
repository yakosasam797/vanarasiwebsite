/* ========================================
   VARANASHI — CONSCIOUS LIVING
   Navigation · Minimal & Intentional
   ======================================== */

export function initNav() {
    const nav = document.getElementById('main-nav');
    const toggle = document.querySelector('.nav-toggle');
    const mobileNav = document.querySelector('.nav-mobile');

    if (!nav) return;

    // ── Scroll-aware styling ──
    let lastScroll = 0;
    let ticking = false;

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;

                // Add scrolled class after threshold
                if (scrollY > 80) {
                    nav.classList.add('scrolled');
                } else {
                    nav.classList.remove('scrolled');
                }

                // Hide/show on scroll direction (subtle)
                if (scrollY > 400) {
                    if (scrollY > lastScroll + 5) {
                        nav.style.transform = 'translateY(-100%)';
                    } else if (scrollY < lastScroll - 5) {
                        nav.style.transform = 'translateY(0)';
                    }
                } else {
                    nav.style.transform = 'translateY(0)';
                }

                lastScroll = scrollY;
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Add transition for hide/show
    nav.style.transition = nav.style.transition
        ? nav.style.transition + ', transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
        : 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';

    // ── Mobile Toggle ──
    if (toggle && mobileNav) {
        toggle.addEventListener('click', () => {
            const isOpen = toggle.classList.toggle('open');
            mobileNav.classList.toggle('open', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';

            // Update hamburger colors when overlay is open
            if (isOpen) {
                toggle.querySelectorAll('span').forEach((s) => {
                    s.style.background = 'var(--color-cream)';
                });
            } else {
                toggle.querySelectorAll('span').forEach((s) => {
                    s.style.background = '';
                });
            }
        });

        // Close on link click
        mobileNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                toggle.classList.remove('open');
                mobileNav.classList.remove('open');
                document.body.style.overflow = '';
                toggle.querySelectorAll('span').forEach((s) => {
                    s.style.background = '';
                });
            });
        });
    }

    // ── Active link highlighting ──
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-link, .nav-mobile a').forEach((link) => {
        const href = link.getAttribute('href');
        if (href === currentPath || (href === '/' && currentPath === '/index.html')) {
            link.classList.add('active');
        }
    });
}
