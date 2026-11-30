import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

// Scroll reveals are native CSS scroll-driven animations (global.css).
// GSAP handles what CSS can't: the split-text intro timeline and pointer physics.
const root = document.documentElement;
const motionOK = matchMedia('(prefers-reduced-motion: no-preference)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

if (motionOK) {
  gsap.registerPlugin(SplitText);
  document.fonts.ready.then(intro);
  if (finePointer) interactions();
}

function intro() {
  const name = document.querySelector<HTMLElement>('[data-split]');
  const photo = document.querySelector<HTMLElement>('[data-photo]');
  if (!name || !photo) return root.classList.add('ready');

  const split = SplitText.create(name, { type: 'chars', mask: 'chars', charsClass: 'char', aria: 'none' });
  // background-clip:text breaks on transformed children, so give each char its own
  // slice of one word-wide gradient.
  // Use offsetLeft (layout position, unaffected by the intro transforms) and re-measure on resize.
  const masks = split.chars.map((c) => c.parentElement as HTMLElement);
  const measure = () => {
    const x0 = masks[0].offsetLeft;
    const last = masks.at(-1)!;
    name.style.setProperty('--gw', `${last.offsetLeft + last.offsetWidth - x0}px`);
    masks.forEach((m, i) => (split.chars[i] as HTMLElement).style.setProperty('--gx', `${m.offsetLeft - x0}px`));
  };
  name.classList.add('is-split');
  new ResizeObserver(measure).observe(name);

  const img = photo.querySelector('img');
  gsap.set('[data-intro]', { autoAlpha: 0, y: 28 });
  gsap.set(img, { clipPath: 'inset(100% 0% 0% 0%)' });
  root.classList.add('ready');

  gsap
    .timeline({ defaults: { ease: 'expo.out', duration: 1.2 } })
    .from(split.chars, { yPercent: 115, rotate: 10, stagger: 0.06, duration: 1.1 }, 0.1)
    .to(img, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' }, 0)
    .from(img, { scale: 1.35, duration: 2, clearProps: 'all' }, 0)
    .to('[data-intro]', { autoAlpha: 1, y: 0, stagger: 0.09, clearProps: 'transform' }, 0.45);
}

function interactions() {
  // Magnetic buttons: drift toward the pointer, spring back on leave.
  document.querySelectorAll<HTMLElement>('.magnetic').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.3);
      y((e.clientY - r.top - r.height / 2) * 0.4);
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)', overwrite: true });
    });
  });

  // Project cards: 3D tilt + spotlight that follows the pointer.
  document.querySelectorAll<HTMLElement>('.project').forEach((card) => {
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    gsap.set(card, { transformPerspective: 900 });
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${px * 100}%`);
      card.style.setProperty('--my', `${py * 100}%`);
      rx((0.5 - py) * 8);
      ry((px - 0.5) * 10);
    });
    card.addEventListener('pointerleave', () => {
      rx(0);
      ry(0);
    });
  });
}
