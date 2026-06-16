/* ============================================================
   BABILON STUDIO — main.js
   Animaciones e interacciones compartidas: header scroll,
   menú móvil, cursor, FAQ, reveal, contadores, marquee, ripple.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. HEADER sticky ──────────────────────────────────────── */
  const header = document.getElementById('site-header');
  if (header) {
    const updateHeader = () => {
      if (window.scrollY > 60) {
        header.classList.remove('is-transparent');
        header.classList.add('is-solid');
      } else {
        header.classList.add('is-transparent');
        header.classList.remove('is-solid');
      }
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  /* ── 2. MENÚ MÓVIL ──────────────────────────────────────────── */
  const toggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileClose = document.getElementById('mobile-nav-close');

  if (toggle && mobileNav) {
    const openMenu = () => {
      mobileNav.removeAttribute('hidden');
      mobileNav.style.display = 'flex';
      requestAnimationFrame(() => mobileNav.classList.add('is-open'));
      toggle.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };
    const closeMenu = () => {
      mobileNav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      setTimeout(() => {
        mobileNav.style.display = 'none';
        mobileNav.setAttribute('hidden', '');
      }, 300);
    };
    toggle.addEventListener('click', openMenu);
    if (mobileClose) mobileClose.addEventListener('click', closeMenu);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  }

  /* ── 3. CURSOR PERSONALIZADO ─────────────────────────────────── */
  if (window.matchMedia('(pointer: fine)').matches) {
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    if (cursor && follower) {
      let mx = 0, my = 0, fx = 0, fy = 0;
      document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        cursor.style.left = mx + 'px';
        cursor.style.top  = my + 'px';
      });
      const animFollower = () => {
        fx += (mx - fx) * .12;
        fy += (my - fy) * .12;
        follower.style.left = fx + 'px';
        follower.style.top  = fy + 'px';
        requestAnimationFrame(animFollower);
      };
      animFollower();
      document.querySelectorAll('a, button, .btn, .service-card, .review-card, .faq-question').forEach(el => {
        el.addEventListener('mouseenter', () => { cursor.classList.add('is-hover'); follower.classList.add('is-hover'); });
        el.addEventListener('mouseleave', () => { cursor.classList.remove('is-hover'); follower.classList.remove('is-hover'); });
      });
    }
  }

  /* ── 4. FAQ ACORDEÓN ────────────────────────────────────────── */
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const wasOpen = item.classList.contains('is-open');
      // Cierra todos
      document.querySelectorAll('.faq-item.is-open').forEach(open => open.classList.remove('is-open'));
      if (!wasOpen) item.classList.add('is-open');
    });
  });

  /* ── 5. REVEAL ON SCROLL (IntersectionObserver) ─────────────── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .gold-line, .clip-reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .15, rootMargin: '0px 0px -50px 0px' });
    revealEls.forEach(el => observer.observe(el));
  }

  /* ── 6. CONTADORES ANIMADOS ──────────────────────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const duration = 2000;
        const start = performance.now();
        const update = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - t, 3);
          const val = target * ease;
          el.textContent = prefix + val.toFixed(decimals) + suffix;
          if (t < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
        countObserver.unobserve(el);
      });
    }, { threshold: .5 });
    counters.forEach(el => countObserver.observe(el));
  }

  /* ── 7. RIPPLE EN BOTONES ────────────────────────────────────── */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const size = Math.max(rect.width, rect.height);
      ripple.style.width  = ripple.style.height = size + 'px';
      ripple.style.left   = (e.clientX - rect.left  - size/2) + 'px';
      ripple.style.top    = (e.clientY - rect.top   - size/2) + 'px';
      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

  /* ── 8. PLACEHOLDER GALLERY → INSTAGRAM ─────────────────────── */
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      window.open('https://www.instagram.com/babilon.studio/', '_blank', 'noopener');
    });
  });

  /* ── 9. TILT 3D EN TARJETAS ──────────────────────────────────── */
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect  = card.getBoundingClientRect();
        const x     = e.clientX - rect.left;
        const y     = e.clientY - rect.top;
        const cx    = rect.width  / 2;
        const cy    = rect.height / 2;
        const rotX  = ((y - cy) / cy) * -8;
        const rotY  = ((x - cx) / cx) *  8;
        card.style.transform = `translateY(-8px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        card.style.transition = 'none';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform  = '';
        card.style.transition = '';
      });
    });
  }

  /* ── 10. ACTIVE NAV LINK ─────────────────────────────────────── */
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    if (link.href && link.href.includes(window.location.host)) {
      const linkPath = new URL(link.href).pathname;
      if (linkPath === currentPath || (currentPath !== '/' && linkPath.startsWith(currentPath.split('/')[1]))) {
        link.classList.add('active');
      }
    }
  });

  /* ── 11. HERO TEXTO PALABRA POR PALABRA (CSS fallback) ──────── */
  const heroTitle = document.querySelector('.hero__title');
  if (heroTitle && !window.gsap) {
    const words = heroTitle.textContent.trim().split(' ');
    heroTitle.innerHTML = words.map((w, i) =>
      `<span class="word" style="animation:wordIn .7s ${.1 + i*.12}s both cubic-bezier(.22,1,.36,1)">
         <span>${w}</span>
       </span>`
    ).join(' ');
  }

  /* ── 12. GSAP (si está cargado) ─────────────────────────────── */
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    /* Hero parallax */
    const heroBg = document.querySelector('.hero__bg');
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      });
    }

    /* Stagger tarjetas servicios */
    gsap.utils.toArray('.service-card').forEach((card, i) => {
      gsap.from(card, {
        y: 60, opacity: 0, duration: .8, delay: i * .12, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' }
      });
    });

    /* Stagger tarjetas blog */
    gsap.utils.toArray('.blog-card').forEach((card, i) => {
      gsap.from(card, {
        y: 50, opacity: 0, duration: .7, delay: i * .15, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' }
      });
    });

    /* Benefits stagger */
    gsap.utils.toArray('.benefit-card').forEach((card, i) => {
      gsap.from(card, {
        y: 40, opacity: 0, scale: .95, duration: .6, delay: i * .1, ease: 'back.out(1.3)',
        scrollTrigger: { trigger: card, start: 'top 85%' }
      });
    });

    /* Línea dorada dibujada */
    gsap.utils.toArray('.gold-line').forEach(line => {
      gsap.from(line, {
        width: 0,
        duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: line, start: 'top 85%' }
      });
    });

    /* Process steps */
    gsap.utils.toArray('.process-step').forEach((step, i) => {
      gsap.from(step, {
        x: -40, opacity: 0, duration: .7, delay: i * .15, ease: 'power3.out',
        scrollTrigger: { trigger: step, start: 'top 88%' }
      });
    });
  }

});

/* ── CSS @keyframes héroe (fallback sin GSAP) ─────────────────── */
const style = document.createElement('style');
style.textContent = `
  @keyframes wordIn {
    from { opacity:0; transform:translateY(32px); }
    to   { opacity:1; transform:translateY(0); }
  }
  .hero__title .word > span {
    display: inline-block;
  }
`;
document.head.appendChild(style);
