// Scroll motion: planet transit with a matching light curve, plus light parallax.
(() => {
  'use strict';
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const SVG = 'http://www.w3.org/2000/svg';

  // Geometry of the star inside assets/star.jpg (image pixels).
  const IMG = { w: 2400, h: 1500 };
  const STAR = { x: 1680, y: 690, r: 555 };
  const PLANET = 47;

  // Position of the planet for progress 0..1, from just left to just right of the star.
  const orbit = (p) => ({
    x: STAR.x + (p * 2 - 1) * STAR.r * 1.22,
    y: STAR.y + STAR.r * (0.17 + (p - 0.5) * 0.12)
  });

  // Schematic brightness loss: covered share of the planet, weaker near the limb.
  const dip = (p) => {
    const at = orbit(p);
    const d = Math.hypot(at.x - STAR.x, at.y - STAR.y);
    const covered = clamp((STAR.r + PLANET - d) / (2 * PLANET));
    const mu = Math.sqrt(Math.max(0, 1 - (Math.min(d, STAR.r) / STAR.r) ** 2));
    return covered * (0.6 + 0.4 * mu);
  };

  const curvePath = (to) => {
    let path = '';
    const steps = Math.max(1, Math.round(to * 160));
    for (let i = 0; i <= steps; i++) {
      const p = (i / steps) * to;
      path += `${i ? 'L' : 'M'}${(p * 360).toFixed(1)} ${(14 + dip(p) * 46).toFixed(1)}`;
    }
    return path;
  };

  const add = (parent, name, attrs) => {
    const el = document.createElementNS(SVG, name);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    parent.appendChild(el);
    return el;
  };

  const transits = [...document.querySelectorAll('.transit')].map((wrap) => {
    const scene = wrap.querySelector('.scene');
    const image = scene.querySelector('.scene-media');
    const planet = document.createElement('div');
    planet.className = 'planet';
    planet.setAttribute('aria-hidden', 'true');
    image.after(planet);

    const curve = add(scene, 'svg', { class: 'curve', viewBox: '0 0 360 86', 'aria-hidden': 'true' });
    add(curve, 'path', { class: 'ghost', d: curvePath(1) });
    const trace = add(curve, 'path', {});
    add(curve, 'text', { x: 0, y: 84 }).textContent =
      document.documentElement.lang === 'de' ? 'Helligkeit (schematisch)' : 'Brightness (schematic)';
    return { wrap, scene, image, planet, trace };
  });

  const parallax = [...document.querySelectorAll('.scene:not(.scene--star)')];

  function draw() {
    const moving = !still.matches;

    transits.forEach(({ wrap, scene, image, planet, trace }) => {
      const range = wrap.offsetHeight - scene.offsetHeight;
      // Without pinning (reduced motion, very short screens) the planet rests mid-transit.
      const p = wrap.classList.contains('is-pinned') && range > 0
        ? clamp(-wrap.getBoundingClientRect().top / range)
        : 0.35;

      // Reproduce object-fit: cover so the planet stays locked to the star at any size.
      const w = image.clientWidth, h = image.clientHeight;
      const scale = Math.max(w / IMG.w, h / IMG.h);
      const [fx, fy] = getComputedStyle(image).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
      const left = image.offsetLeft + (w - IMG.w * scale) * fx;
      const top = image.offsetTop + (h - IMG.h * scale) * fy;
      const at = orbit(p);
      const size = PLANET * 2 * scale;
      planet.style.width = planet.style.height = `${size}px`;
      planet.style.transform = `translate3d(${left + at.x * scale - size / 2}px, ${top + at.y * scale - size / 2}px, 0)`;
      trace.setAttribute('d', curvePath(p));
    });

    parallax.forEach((scene) => {
      const media = scene.querySelector('.scene-media');
      const top = scene.getBoundingClientRect().top;
      if (!media || Math.abs(top) > innerHeight * 1.5) return;
      const board = scene.classList.contains('scene--board');
      // Hero images drift slower than the page; the board rises into place.
      const shift = !moving ? 0 : board ? Math.max(0, top) * 0.18 : Math.max(0, -top) * 0.35;
      const zoom = !moving || board ? 1 : 1 + clamp(-top / scene.offsetHeight) * 0.12;
      media.style.transform = `translate3d(0, ${shift}px, 0) scale(${zoom})`;
    });
  }

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; draw(); });
  };

  function layout() {
    transits.forEach(({ wrap, scene }) => {
      wrap.classList.remove('is-pinned');
      // Pin only if the whole scene fits on screen, so no text gets cut off.
      wrap.classList.toggle('is-pinned', !still.matches && scene.offsetHeight <= innerHeight + 2);
    });
    schedule();
  }

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', layout);
  still.addEventListener('change', layout);
  layout();
})();
