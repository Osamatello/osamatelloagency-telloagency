'use client';

import { useEffect } from 'react';

/**
 * Moves section content in step with the block field. Each `[data-fx]` element
 * enters the way its formation behaves: panels stand up with the skyline,
 * problems tumble in while answers slide in straight, cards swing with the
 * helix, questions ripple with the floor. Everything is fully settled through
 * the middle of the screen, which is where it is read.
 *
 * Without script or with reduced motion nothing is touched and all content is
 * simply visible. An element with a resting transform declares it in `data-rest`.
 */

type Item = { el: HTMLElement; fx: string; top: number; height: number; lag: number; seed: number; rest: string; shown: string };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (v: number) => 1 - Math.pow(1 - v, 3);

/** Layout position, unaffected by the transforms this file applies. */
export function layoutBox(el: HTMLElement) {
  let left = 0, top = 0;
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) {
    left += node.offsetLeft;
    top += node.offsetTop;
  }
  return { left, top, width: el.offsetWidth, height: el.offsetHeight };
}

const ORIGIN: Record<string, string> = { tower: '50% 100%', wave: '50% 0%' };

function pose(item: Item, q: number, out: number, dir: number) {
  const { fx, seed } = item;
  const leave = `translate3d(0,${(-out * 36).toFixed(1)}px,${(-out * 160).toFixed(1)}px) rotateX(${(out * 24).toFixed(2)}deg)`;
  const px = (v: number) => `${v.toFixed(1)}px`, deg = (v: number) => `${v.toFixed(2)}deg`;
  switch (fx) {
    case 'tower':
      return `${leave} translate3d(0,${px(q * 90)},0) rotateX(${deg(q * -72)})`;
    case 'scatter':
      return `${leave} translate3d(${px(-dir * q * (120 + seed * 160))},${px((seed - 0.5) * q * 240)},${px(-q * 260)}) rotate(${deg((seed - 0.5) * q * 46)})`;
    case 'order':
      return `${leave} translate3d(${px(dir * q * 260)},0,0)`;
    case 'swing-start':
      return `${leave} translate3d(${px(-dir * q * 80)},0,${px(-q * 160)}) rotateY(${deg(dir * q * 82)})`;
    case 'swing-end':
      return `${leave} translate3d(${px(dir * q * 80)},0,${px(-q * 160)}) rotateY(${deg(-dir * q * 82)})`;
    case 'wave':
      return `${leave} translate3d(${px(Math.sin(q * 3.1) * 18 * dir)},${px(q * 54)},0) rotateX(${deg(q * -64)})`;
    default:
      return `${leave} translate3d(0,${px(q * 76)},${px(-q * 220)}) rotateX(${deg(q * -20)})`;
  }
}

export function Choreography() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dir = document.documentElement.dir === 'rtl' ? -1 : 1;
    let items: Item[] = [];
    let height = window.innerHeight, frame = 0, y = window.scrollY;

    const measure = () => {
      height = window.innerHeight;
      const width = window.innerWidth;
      const known = new Map(items.map((i) => [i.el, i]));
      items = Array.from(document.querySelectorAll<HTMLElement>('#home-content [data-fx]')).map((el, i) => {
        const box = layoutBox(el);
        const old = known.get(el);
        const seed = Math.abs(Math.sin((i + 1) * 91.7) * 4375.5) % 1;
        // Side-by-side items follow each other instead of landing together.
        const lag = width < 768 ? 0 : (dir > 0 ? box.left : width - box.left - box.width) / width * 0.1;
        return { el, fx: el.dataset.fx || 'rise', top: box.top, height: box.height, lag, seed, rest: el.dataset.rest || '', shown: old?.shown ?? '' };
      });
      wake();
    };

    const paint = () => {
      for (const item of items) {
        const top = item.top - y, bottom = top + item.height;
        if (top > height * 1.5 || bottom < -height * 0.5) continue;
        const e = easeOut(clamp((height * (1 - item.lag) - top) / (height * 0.24)));
        const out = clamp((height * 0.15 - bottom) / (height * 0.13));
        const q = 1 - e;
        const settled = q < 0.002 && out < 0.002;
        const transform = settled ? item.rest || 'none' : `perspective(1100px) ${pose(item, q, out, dir)} ${item.rest}`;
        const opacity = settled ? 1 : Math.min(clamp(e * 1.5), 1 - out * 0.9);
        const key = transform + opacity.toFixed(3);
        if (key === item.shown) continue;
        item.shown = key;
        item.el.style.transformOrigin = ORIGIN[item.fx] ?? '50% 50%';
        item.el.style.transform = transform;
        item.el.style.opacity = opacity.toFixed(3);
      }
    };

    const tick = () => {
      const gap = window.scrollY - y;
      y = Math.abs(gap) < 0.4 ? window.scrollY : y + gap * 0.2;
      paint();
      frame = y === window.scrollY ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', measure);
      items.forEach(({ el, rest }) => { el.style.opacity = ''; el.style.transform = rest; });
    };
  }, []);
  return null;
}
