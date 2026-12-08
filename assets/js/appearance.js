(() => {
  'use strict';
  const root = document.documentElement;
  const panel = document.querySelector('.appearance-panel');
  const palette = document.querySelector('#site-palette');
  const toggle = document.querySelector('.motion-toggle');
  const canvas = document.querySelector('.particle-background');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  let paused = false;
  try {
    const savedPalette = localStorage.getItem('site-palette');
    if (Array.from(palette.options).some(option => option.value === savedPalette)) {
      palette.value = savedPalette;
    }
    paused = localStorage.getItem('background-motion') === 'paused';
  } catch (_) {}

  const store = (key, value) => {
    try { localStorage.setItem(key, value); } catch (_) {}
  };

  const applyPalette = () => {
    root.dataset.palette = palette.value;
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(root).getPropertyValue('--paper').trim();
  };
  applyPalette();
  palette.addEventListener('change', () => {
    applyPalette();
    store('site-palette', palette.value);
  });
  panel.hidden = false;
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel.open) {
      panel.open = false;
      panel.querySelector('summary').focus();
    }
  });

  const context = canvas.getContext('2d');
  if (!context) return;

  let width, height, particles;
  let frame = null;
  let lastTime = null;
  let pointer = null;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    const count = Math.max(32, Math.min(96, Math.round(width * height / 12000)));
    particles = Array.from({ length: count }, () => {
      const direction = Math.random() * Math.PI * 2;
      const speed = 13 + Math.random() * 22;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(direction) * speed,
        vy: Math.sin(direction) * speed,
        radius: 1.2 + Math.random() * 1.8,
      };
    });
  }

  function draw(time) {
    const seconds = lastTime === null ? 0 : Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;
    context.clearRect(0, 0, width, height);

    for (const particle of particles) {
      particle.x = (particle.x + particle.vx * seconds + width) % width;
      particle.y = (particle.y + particle.vy * seconds + height) % height;
    }

    const reach = width < 600 ? 105 : 145;
    for (let i = 0; i < particles.length; i++) {
      const point = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const neighbor = particles[j];
        const distance = Math.hypot(point.x - neighbor.x, point.y - neighbor.y);
        if (distance < reach) {
          context.globalAlpha = 0.25 * (1 - distance / reach);
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(neighbor.x, neighbor.y);
          context.stroke();
        }
      }
      const distanceToPointer = pointer ? Math.hypot(point.x - pointer.x, point.y - pointer.y) : Infinity;
      if (distanceToPointer < 155) {
        context.globalAlpha = 0.46 * (1 - distanceToPointer / 155);
        context.beginPath();
        context.moveTo(pointer.x, pointer.y);
        context.lineTo(point.x, point.y);
        context.stroke();
      }
      context.globalAlpha = distanceToPointer < 155 ? 0.58 : 0.32;
      context.beginPath();
      context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
      context.fill();
    }

    frame = requestAnimationFrame(draw);
  }

  function updateInk() {
    const ink = getComputedStyle(root).getPropertyValue('--teal').trim();
    context.fillStyle = ink;
    context.strokeStyle = ink;
  }

  function updateMotion() {
    root.classList.toggle('motion-playing', !paused && !reducedMotion.matches);
    toggle.hidden = reducedMotion.matches;
    toggle.textContent = paused ? 'Resume background motion' : 'Pause background motion';
    if (paused || reducedMotion.matches || document.hidden) {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      lastTime = null;
      context.clearRect(0, 0, width, height);
      return;
    }
    if (frame === null) frame = requestAnimationFrame(draw);
  }

  resize();
  updateInk();
  updateMotion();
  window.addEventListener('resize', () => {
    resize();
    updateInk();
  });
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'touch') pointer = { x: event.clientX, y: event.clientY };
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { pointer = null; });
  document.addEventListener('visibilitychange', updateMotion);
  reducedMotion.addEventListener('change', updateMotion);
  palette.addEventListener('change', updateInk);
  toggle.addEventListener('click', () => {
    paused = !paused;
    store('background-motion', paused ? 'paused' : 'playing');
    updateMotion();
  });
})();
