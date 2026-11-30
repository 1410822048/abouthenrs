import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

// One orchestrated moment: the page-load intro. Everything else is native CSS
// (word-by-word about text on scroll, hover states) in global.css.
const root = document.documentElement;

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  gsap.registerPlugin(SplitText);
  document.fonts.ready.then(intro);
}

function intro() {
  const name = document.querySelector<HTMLElement>('[data-split]');
  const photo = document.querySelector<HTMLElement>('[data-photo]');
  if (!name || !photo) return root.classList.add('ready');

  const split = SplitText.create(name, { type: 'chars', mask: 'chars', aria: 'none' });
  const img = photo.querySelector('img');

  gsap.set('[data-intro]', { autoAlpha: 0 });
  gsap.set(photo, { clipPath: 'inset(100% 0% 0% 0%)' });
  root.classList.add('ready');

  gsap
    .timeline({ defaults: { ease: 'expo.out' } })
    // Letters rise out of the baseline condensed and light, then open up to full width and weight.
    .from(split.chars, {
      yPercent: 105, fontStretch: '75%', fontWeight: 300,
      duration: 1.5, stagger: 0.07,
    }, 0.15)
    .to(photo, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath' }, 0)
    .from(img, { scale: 1.25, duration: 2.2, clearProps: 'transform' }, 0)
    .to('[data-intro]', { autoAlpha: 1, duration: 1, stagger: 0.12 }, 0.9);
}
