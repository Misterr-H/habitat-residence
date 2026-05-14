/* =====================================================================
   HABITAT RESIDENCE — GSAP motion engine
   Paradigms: pinned horizontal scroll (neighborhood),
              card-stack reveal (testimonials),
              image scale-fade, parallax hero
   ===================================================================== */

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------------------
     HERO — entrance + image parallax
  --------------------------------------------------------------------- */
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTl.from('.hero-eyebrow', { y: 16, opacity: 0, duration: 0.9 }, 0.1)
        .from('.hero-title', { y: 36, opacity: 0, duration: 1.2 }, 0.25)
        .from('.hero-sub', { y: 22, opacity: 0, duration: 1 }, 0.6)
        .from('.hero-ctas .btn', { y: 18, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.8)
        .from('.hero-foot > *', { y: 12, opacity: 0, duration: 0.8, stagger: 0.06 }, 1.0)
        .from('.hero-image', { x: 60, opacity: 0, duration: 1.2 }, 0.4)
        .from('.hero-card', { y: 30, opacity: 0, duration: 0.9 }, 1.1);

  gsap.to('.hero-image img', {
    yPercent: -10, scale: 1.05,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top', end: 'bottom top', scrub: 1
    }
  });

  /* ---------------------------------------------------------------------
     NAV — subtle shadow on scroll
  --------------------------------------------------------------------- */
  ScrollTrigger.create({
    start: 80,
    onEnter: () => document.querySelector('.nav').style.boxShadow = '0 12px 32px -16px rgba(13, 35, 41, 0.18)',
    onLeaveBack: () => document.querySelector('.nav').style.boxShadow = 'none'
  });

  /* ---------------------------------------------------------------------
     INTRO — reveals
  --------------------------------------------------------------------- */
  gsap.from('.intro-left > *', {
    y: 32, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.intro-grid', start: 'top 75%' }
  });
  gsap.from('.intro-right p', {
    y: 24, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out',
    scrollTrigger: { trigger: '.intro-right', start: 'top 75%' }
  });
  gsap.from('.intro-pillars .pillar', {
    y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out',
    scrollTrigger: { trigger: '.intro-pillars', start: 'top 80%' }
  });

  /* ---------------------------------------------------------------------
     SECTION HEADS — generic reveal
  --------------------------------------------------------------------- */
  gsap.utils.toArray('.section-head, .gal-head, .nb-head').forEach(head => {
    gsap.from(head.children, {
      y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: head, start: 'top 82%' }
    });
  });

  /* ---------------------------------------------------------------------
     ROOMS HORIZONTAL ACCORDION — reveal
  --------------------------------------------------------------------- */
  gsap.from('.h-accordion .slice', {
    y: 60, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.h-accordion', start: 'top 75%' }
  });

  /* ---------------------------------------------------------------------
     AMENITIES BENTO — reveal + image parallax
  --------------------------------------------------------------------- */
  gsap.from('.b-card', {
    y: 50, opacity: 0, duration: 1, stagger: 0.08, ease: 'power3.out',
    scrollTrigger: { trigger: '.bento', start: 'top 78%' }
  });
  gsap.utils.toArray('.b-img img').forEach(img => {
    gsap.to(img, {
      yPercent: -8, ease: 'none',
      scrollTrigger: {
        trigger: img.closest('.b-card'),
        start: 'top bottom', end: 'bottom top', scrub: 1
      }
    });
  });

  /* ---------------------------------------------------------------------
     NEIGHBORHOOD — pinned horizontal scroll
  --------------------------------------------------------------------- */
  if (window.matchMedia('(min-width: 981px)').matches) {
    const track = document.querySelector('.nb-track');
    const cards = document.querySelectorAll('.nb-card');
    if (track && cards.length) {
      // Compute scroll distance: track total width minus viewport
      const computeScroll = () => track.scrollWidth - window.innerWidth + 80;

      gsap.to(track, {
        x: () => -computeScroll(),
        ease: 'none',
        scrollTrigger: {
          trigger: '.nb-pin',
          start: 'top top+=80',
          end: () => '+=' + computeScroll(),
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
    }
  } else {
    // Mobile: regular horizontal scroll
    const track = document.querySelector('.nb-track');
    if (track) {
      track.style.overflowX = 'auto';
      track.style.scrollSnapType = 'x mandatory';
      track.style.paddingBottom = '20px';
    }
  }

  /* ---------------------------------------------------------------------
     GALLERY MOSAIC — scale-fade as items enter
  --------------------------------------------------------------------- */
  gsap.utils.toArray('.m').forEach((item, i) => {
    gsap.fromTo(item,
      { scale: 0.92, opacity: 0.3, y: 30 },
      {
        scale: 1, opacity: 1, y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 88%' }
      }
    );
    // Subtle image parallax
    const img = item.querySelector('img');
    if (img) {
      gsap.to(img, {
        yPercent: -6, ease: 'none',
        scrollTrigger: {
          trigger: item,
          start: 'top bottom', end: 'bottom top', scrub: 1
        }
      });
    }
  });

  /* ---------------------------------------------------------------------
     VOICES — card stack reveal with rotation
  --------------------------------------------------------------------- */
  gsap.utils.toArray('.v-card').forEach((card, i) => {
    gsap.from(card, {
      y: 60 + (i * 20),
      opacity: 0,
      rotation: i % 2 === 0 ? -1.5 : 1.2,
      scale: 0.96,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 85%' }
    });
  });
  gsap.from('.voices-left > *', {
    y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.voices-left', start: 'top 78%' }
  });

  /* ---------------------------------------------------------------------
     RESERVE — bg parallax + content reveal
  --------------------------------------------------------------------- */
  gsap.to('.reserve-bg img', {
    yPercent: 14, scale: 1.08, ease: 'none',
    scrollTrigger: {
      trigger: '.reserve', start: 'top bottom', end: 'bottom top', scrub: 1
    }
  });
  gsap.from('.reserve-copy > *', {
    y: 32, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.reserve', start: 'top 70%' }
  });
  gsap.from('.reserve-form', {
    y: 50, opacity: 0, duration: 1.2, ease: 'power3.out',
    scrollTrigger: { trigger: '.reserve-form', start: 'top 80%' }
  });

  /* ---------------------------------------------------------------------
     FOOTER — wordmark reveal
  --------------------------------------------------------------------- */
  gsap.from('.footer-wordmark span', {
    y: 100, opacity: 0, duration: 1.6, ease: 'power3.out',
    scrollTrigger: { trigger: '.footer-wordmark', start: 'top 90%' }
  });
  gsap.from('.footer-grid > div', {
    y: 26, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.footer-grid', start: 'top 85%' }
  });

  // Refresh after fonts load to correct layout shift
  if ('fonts' in document) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
});
