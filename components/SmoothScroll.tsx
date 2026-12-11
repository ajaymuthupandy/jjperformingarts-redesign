'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headerH = () => (document.querySelector('.header') as HTMLElement)?.offsetHeight || 0;
    const lenis = reduce ? null : new Lenis({ duration: 1.1, smoothWheel: true });
    (window as any).__lenis = lenis;
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute('href')!;
      const el = id === '#' ? null : (document.querySelector(id) as HTMLElement | null);
      if (!el) return;
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - headerH();
      if (lenis) lenis.scrollTo(Math.round(top), { duration: 1.2 });
      else window.scrollTo({ top, behavior: 'auto' });
      history.replaceState(null, '', id);
    };
    document.addEventListener('click', onClick);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    // land correctly when opened with a hash
    if (location.hash) {
      const el = document.querySelector(location.hash) as HTMLElement | null;
      if (el) setTimeout(() => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - headerH()), 60);
    }
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('load', refresh);
      lenis?.destroy();
    };
  }, []);
  return null;
}
