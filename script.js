/* -------------------------------------------------------------
   Tanushree P — Portfolio interactions
   Loader · custom cursor · reveal-on-scroll · clock
   ------------------------------------------------------------- */

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* --- Loader ------------------------------------------------- */
  const loader = $('#loader');
  const count = $('#loaderCount');
  let n = 0;
  const tick = () => {
    n = Math.min(100, n + Math.floor(Math.random() * 9) + 4);
    count.textContent = String(n).padStart(2, '0');
    if (n < 100) {
      setTimeout(tick, 90);
    } else {
      setTimeout(() => {
        loader.classList.add('is-done');
        document.body.classList.add('is-ready');
      }, 350);
    }
  };
  window.addEventListener('load', tick);

  /* --- Custom cursor ------------------------------------------ */
  const cursor = $('#cursor');
  const dot = $('#cursorDot');
  let cx = 0, cy = 0, tx = 0, ty = 0;

  window.addEventListener('mousemove', (e) => {
    tx = e.clientX; ty = e.clientY;
    dot.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`;
  });

  const loop = () => {
    cx += (tx - cx) * 0.15;
    cy += (ty - cy) * 0.15;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  const hoverables = 'a, button, .project, .portrait-card, .contact-link';
  $$(hoverables).forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
  });

  /* --- Reveal on scroll --------------------------------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35, rootMargin: '0px 0px -8% 0px' });

  $$('.project-title .reveal, .contact-link .reveal').forEach(el => io.observe(el));

  /* --- Live clock (Bangalore, UTC+5:30) ----------------------- */
  const clock = $('#clock');
  const fmt = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false, timeZone: 'Asia/Kolkata'
  });
  const updateClock = () => { clock.textContent = fmt.format(new Date()) + ' IST'; };
  updateClock();
  setInterval(updateClock, 1000);

  /* --- Subtle hero parallax ----------------------------------- */
  const orb = $('.hero-orb');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    if (orb) orb.style.transform = `translate(${x}px, ${y}px)`;
  }, { passive: true });
})();
