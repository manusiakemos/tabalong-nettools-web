/**
 * Binary particles behind the home hero: 0s and 1s in the brand spectrum
 * drift around and scatter away from the pointer (mouse, pen, or finger).
 *
 * - Decorative only: the canvas is aria-hidden and ignores pointer events.
 * - Motion: still frame under prefers-reduced-motion; otherwise a visible
 *   pause button (WCAG 2.2.2), remembered in localStorage. It also stops while
 *   the hero is off screen or the tab is hidden.
 * - Elements marked [data-particles-avoid] outside the glass panel (caption,
 *   pause button) keep particles away so their text is never drawn over.
 */

const COLOR_TOKENS = [
  '--accent-blue',
  '--spectrum-sky',
  '--accent-green',
  '--accent-yellow',
  '--accent-red',
  '--spectrum-violet',
];
const STORAGE_KEY = 'hero-motion';
/** Pointer influence radius in CSS px and its push in px/s². */
const REPEL_RADIUS = 140;
const REPEL_FORCE = 2600;
/** How fast a scattered particle returns to its own drift, per second. */
const SETTLE_RATE = 1.6;
/**
 * 30 fps is plenty for slow drift, and halves the work of the glass panel's
 * backdrop blur, which is recomputed every time the canvas behind it changes.
 */
const FRAME_MS = 1000 / 30;
/** A tap scatters the particles for this long before they settle back. */
const TOUCH_HOLD_MS = 600;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Own drift velocity, px/s. */
  driftX: number;
  driftY: number;
  size: number;
  color: number;
  glyph: '0' | '1';
  /** Time (ms) when the glyph flips next. */
  flipAt: number;
}

interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const random = (min: number, max: number) => min + Math.random() * (max - min);

export function startParticles(hero: HTMLElement): void {
  const canvas = hero.querySelector<HTMLCanvasElement>('[data-particles]');
  const context = canvas?.getContext('2d');
  if (!canvas || !context) return;
  const toggle = hero.querySelector<HTMLButtonElement>('[data-motion-toggle]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let particles: Particle[] = [];
  let width = 0;
  let height = 0;
  let colors: string[] = [];
  let alpha = 0.6;
  let fontFamily = 'monospace';
  let avoid: Rect[] = [];
  const pointer = { x: 0, y: 0, active: false };
  let onScreen = true;
  let paused = readPaused();
  let frame = 0;
  let last = 0;

  function readPaused(): boolean {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'paused';
    } catch {
      return false;
    }
  }

  function readStyle() {
    const root = getComputedStyle(document.documentElement);
    colors = COLOR_TOKENS.map((name) => root.getPropertyValue(name).trim()).filter(Boolean);
    alpha = Number.parseFloat(root.getPropertyValue('--particle-alpha')) || 0.6;
    fontFamily = root.getPropertyValue('--font-mono').trim() || 'monospace';
  }

  function makeParticle(now: number): Particle {
    const speed = random(8, 24);
    const angle = random(0, Math.PI * 2);
    const driftX = Math.cos(angle) * speed;
    const driftY = Math.sin(angle) * speed;
    return {
      x: random(0, width),
      y: random(0, height),
      vx: driftX,
      vy: driftY,
      driftX,
      driftY,
      size: Math.round(random(11, 21)),
      color: Math.floor(random(0, COLOR_TOKENS.length)),
      glyph: Math.random() < 0.5 ? '0' : '1',
      flipAt: now + random(1500, 7000),
    };
  }

  function measure() {
    const box = canvas!.getBoundingClientRect();
    width = box.width;
    height = box.height;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = Math.round(width * ratio);
    canvas!.height = Math.round(height * ratio);
    context!.setTransform(ratio, 0, 0, ratio, 0, 0);

    // Text outside the glass panel that particles must keep clear of.
    avoid = [...hero.querySelectorAll<HTMLElement>('[data-particles-avoid]')]
      .filter((element) => !element.hidden && !element.classList.contains('hero-glass'))
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          left: rect.left - box.left - 12,
          top: rect.top - box.top - 12,
          right: rect.right - box.left + 12,
          bottom: rect.bottom - box.top + 12,
        };
      });

    const target = Math.round(Math.min(190, Math.max(36, (width * height) / 6500)));
    const now = performance.now();
    if (Math.abs(target - particles.length) > target * 0.25) {
      particles = Array.from({ length: target }, () => makeParticle(now));
    } else {
      for (const particle of particles) {
        particle.x = Math.min(particle.x, width);
        particle.y = Math.min(particle.y, height);
      }
    }
  }

  const hidden = (x: number, y: number) =>
    avoid.some((rect) => x > rect.left && x < rect.right && y > rect.top && y < rect.bottom);

  function step(seconds: number, now: number) {
    const radius2 = REPEL_RADIUS * REPEL_RADIUS;
    const settle = Math.min(1, seconds * SETTLE_RATE);
    for (const particle of particles) {
      if (pointer.active) {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance2 = dx * dx + dy * dy;
        if (distance2 < radius2 && distance2 > 0.01) {
          const distance = Math.sqrt(distance2);
          const push = (1 - distance / REPEL_RADIUS) ** 2 * REPEL_FORCE * seconds;
          particle.vx += (dx / distance) * push;
          particle.vy += (dy / distance) * push;
        }
      }
      particle.vx += (particle.driftX - particle.vx) * settle;
      particle.vy += (particle.driftY - particle.vy) * settle;
      particle.x += particle.vx * seconds;
      particle.y += particle.vy * seconds;

      // Wrap around the edges, just outside the visible area.
      const margin = 24;
      if (particle.x < -margin) particle.x = width + margin;
      else if (particle.x > width + margin) particle.x = -margin;
      if (particle.y < -margin) particle.y = height + margin;
      else if (particle.y > height + margin) particle.y = -margin;

      if (now >= particle.flipAt) {
        particle.glyph = particle.glyph === '0' ? '1' : '0';
        particle.flipAt = now + random(1500, 7000);
      }
    }
  }

  function draw() {
    context!.clearRect(0, 0, width, height);
    context!.globalAlpha = alpha;
    context!.textAlign = 'center';
    context!.textBaseline = 'middle';
    let font = '';
    for (const particle of particles) {
      if (hidden(particle.x, particle.y)) continue;
      const next = `500 ${particle.size}px ${fontFamily}`;
      if (next !== font) {
        context!.font = next;
        font = next;
      }
      context!.fillStyle = colors[particle.color % colors.length] ?? '#888';
      context!.fillText(particle.glyph, particle.x, particle.y);
    }
  }

  function tick(time: number) {
    frame = requestAnimationFrame(tick);
    // last can be ahead of the first frame's timestamp after a resume.
    if (time - last < FRAME_MS - 2) return;
    const seconds = Math.max(0, Math.min(0.05, (time - last) / 1000));
    last = time;
    step(seconds, time);
    draw();
  }

  const animating = () => !paused && onScreen && !document.hidden && !reducedMotion.matches;

  function sync() {
    if (animating() && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else if (!animating() && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    if (toggle) {
      // Nothing moves under reduced motion, so there is nothing to pause.
      toggle.hidden = reducedMotion.matches;
      toggle.querySelector<HTMLElement>('[data-when="running"]')!.hidden = paused;
      toggle.querySelector<HTMLElement>('[data-when="paused"]')!.hidden = !paused;
    }
  }

  // Pointer position relative to the canvas. A mouse or pen scatters while it
  // hovers; a finger scatters where it touches down, for a moment after the tap
  // (a drag becomes a scroll, which cancels the pointer).
  let release = 0;
  const follow = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
    pointer.active = true;
    window.clearTimeout(release);
  };
  const letGo = (event: PointerEvent) => {
    window.clearTimeout(release);
    if (event.pointerType === 'touch') {
      release = window.setTimeout(() => (pointer.active = false), TOUCH_HOLD_MS);
    } else if (event.type !== 'pointerup') {
      pointer.active = false;
    }
  };
  hero.addEventListener('pointerdown', follow);
  hero.addEventListener('pointermove', follow);
  hero.addEventListener('pointerleave', letGo);
  hero.addEventListener('pointerup', letGo);
  hero.addEventListener('pointercancel', letGo);

  toggle?.addEventListener('click', () => {
    paused = !paused;
    try {
      localStorage.setItem(STORAGE_KEY, paused ? 'paused' : 'running');
    } catch {
      /* keep the choice for this visit only */
    }
    sync();
  });

  new ResizeObserver(() => {
    measure();
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? true;
    sync();
  }).observe(hero);
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', () => {
    sync();
    // The pause button appears or disappears, so its keep-clear box changes.
    measure();
    draw();
  });
  // The theme decides the particle opacity; redraw once when it changes.
  new MutationObserver(() => {
    readStyle();
    draw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  readStyle();
  // sync() first: it reveals the pause button, whose box measure() keeps clear.
  sync();
  measure();
  draw();
  // Text boxes and glyph metrics settle once the self-hosted fonts arrive.
  void document.fonts?.ready.then(() => {
    measure();
    draw();
  });
}
