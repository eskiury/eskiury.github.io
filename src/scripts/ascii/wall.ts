import { glyph, petals, rosette } from './rosette';

/**
 * The tiled wall keeps hidden azulejos drawn in ASCII. The pointer uncovers them,
 * a click sends a wave. Nothing moves by itself after the opening wave.
 */
const CELL_W = 10;
const CELL_H = 15;
const REACH = 150;
const WAVE_SPEED = 800;
const WAVE_LIFE = 1.8;

export function startWall(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const css = getComputedStyle(document.documentElement);
  const flowers = document.querySelectorAll<HTMLElement>('[data-rosette]');
  const quiet = document.querySelectorAll<HTMLElement>('[data-quiet]');
  let waves: { x: number; y: number; age: number }[] = [];
  let pointer: { x: number; y: number } | null = null;
  let heat = new Float32Array(0);
  let cols = 0;
  let rows = 0;
  let last = 0;
  let running = false;

  function resize() {
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    cols = Math.ceil(innerWidth / CELL_W);
    rows = Math.ceil(innerHeight / CELL_H);
    heat = new Float32Array(cols * rows);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx!.font = `700 13px ${css.getPropertyValue('--mono')}`;
    ctx!.textBaseline = 'middle';
    ctx!.textAlign = 'center';
  }

  function frame(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const tile = parseFloat(css.getPropertyValue('--tile'));
    const decay = Math.exp(-dt * 1.7);
    // Text that sits directly on the wall stays on a clean background.
    const clear = Array.from(quiet, (el) => el.getBoundingClientRect());
    let alive = false;

    waves = waves.filter((w) => (w.age += dt) < WAVE_LIFE);
    ctx!.clearRect(0, 0, innerWidth, innerHeight);
    ctx!.fillStyle = css.getPropertyValue('--cobalt'); // changes with the theme

    for (let r = 0; r < rows; r++) {
      const y = (r + 0.5) * CELL_H;
      for (let c = 0; c < cols; c++) {
        const x = (c + 0.5) * CELL_W;
        const i = r * cols + c;
        let h = heat[i] * decay;
        if (pointer) h = Math.max(h, 1 - Math.hypot(x - pointer.x, y - pointer.y) / REACH);
        for (const w of waves) {
          const off = Math.abs(Math.hypot(x - w.x, y - w.y) - w.age * WAVE_SPEED);
          if (off < 45) h = Math.max(h, (1 - off / 45) * (1 - w.age / WAVE_LIFE));
        }
        heat[i] = h;
        if (h < 0.03) continue;
        alive = true;
        if (clear.some((b) => x > b.left - 8 && x < b.right + 8 && y > b.top - 8 && y < b.bottom + 8)) continue;

        const px = (((x + scrollX) % tile) / tile - 0.5) * 2.1;
        const py = (((y + scrollY) % tile) / tile - 0.5) * 2.1;
        const v = Math.max(petals(px, py, (1 - h) * 0.4), petals(Math.abs(px) - 1.05, Math.abs(py) - 1.05) * 0.6);
        ctx!.globalAlpha = Math.min(1, h * 1.5) * (0.35 + 0.65 * v);
        ctx!.fillText(v > 0 ? glyph(v) : '.', x, y);
      }
    }
    pointer = null;
    running = alive || waves.length > 0;
    if (running) requestAnimationFrame(frame);
  }

  function wake() {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }

  function ripple(x: number, y: number) {
    waves.push({ x, y, age: 0 });
    waves = waves.slice(-4);
    wake();
  }

  resize();
  addEventListener('resize', resize);
  addEventListener('pointermove', (e) => {
    pointer = { x: e.clientX, y: e.clientY };
    const text = rosette((e.clientX / innerWidth) * (Math.PI / 2));
    flowers.forEach((el) => { if (el.textContent !== text) el.textContent = text; });
    wake();
  }, { passive: true });
  addEventListener('pointerdown', (e) => ripple(e.clientX, e.clientY), { passive: true });

  const start = document.querySelector('.medallion')?.getBoundingClientRect();
  document.fonts.ready.then(() => {
    if (start) ripple(start.left + start.width / 2, start.top + start.height / 2);
  });
}
