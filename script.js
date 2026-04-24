document.addEventListener('DOMContentLoaded', () => {

    /* ─── MOBILE MENU ─── */
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            hamburger.classList.toggle('open', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close on nav link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('open');
                document.body.style.overflow = '';
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }


    /* ─── SMOOTH MODAL FEEDBACK FOR BUTTONS ─── */
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const href = btn.getAttribute('href') || '';
            if (href.startsWith('#')) {
                const target = document.querySelector(href);
                // If no actual section exists (e.g. #signup, #demo), show toast
                if (!target) {
                    e.preventDefault();
                    showToast('🚀 Thanks! In production, this would open the signup flow.');
                }
            }
        });
    });


    /* ─── TOAST NOTIFICATION ─── */
    function showToast(message) {
        // Remove existing toast
        const existing = document.getElementById('devflow-toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.id = 'devflow-toast';
        toast.textContent = message;
        Object.assign(toast.style, {
            position:        'fixed',
            bottom:          '2rem',
            left:            '50%',
            transform:       'translateX(-50%) translateY(20px)',
            background:      '#1C1C1F',
            border:          '1px solid rgba(200,240,74,0.3)',
            color:           '#F0EEE9',
            fontFamily:      "'Outfit', sans-serif",
            fontSize:        '0.9rem',
            padding:         '0.85rem 1.75rem',
            borderRadius:    '10px',
            boxShadow:       '0 16px 40px rgba(0,0,0,0.5)',
            zIndex:          '9999',
            opacity:         '0',
            transition:      'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            whiteSpace:      'nowrap',
            pointerEvents:   'none',
        });

        document.body.appendChild(toast);

        // Trigger animation
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                toast.style.opacity = '1';
                toast.style.transform = 'translateX(-50%) translateY(0)';
            });
        });

        // Auto-dismiss
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(10px)';
            setTimeout(() => toast.remove(), 350);
        }, 3000);
    }


    /* ─── INTERSECTION OBSERVER — FADE-IN ON SCROLL ─── */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.feature-card, .step, .pricing-card').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
        observer.observe(el);
    });

    // Inject the .visible styles dynamically
    const style = document.createElement('style');
    style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
    document.head.appendChild(style);


    /* ─── NAVBAR SCROLL SHADOW ─── */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        navbar.style.borderBottomColor = window.scrollY > 10
            ? 'rgba(255,255,255,0.1)'
            : 'rgba(255,255,255,0.06)';
    }, { passive: true });

});