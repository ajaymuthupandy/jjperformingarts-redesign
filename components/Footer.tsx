'use client';
import { useEffect, useRef } from 'react';
import { NAV, CONTACT } from './data';

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const set = () => document.documentElement.style.setProperty('--footer-h', `${ref.current!.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(ref.current!);
    return () => ro.disconnect();
  }, []);
  return (
    <footer className="footer" ref={ref}>
      <div className="wrap">
        <a href="#home" className="logo" aria-label="Back to top"><img src="/logo-light.png" alt="JJ Performing Arts Academy" width={1370} height={634} loading="lazy" /></a>
        <nav className="fnav" aria-label="Footer">{NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
        <div className="fsocial">{CONTACT.socials.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noopener noreferrer">{l}</a>)}</div>
        <div className="fbase">
          <span>© 2026 JJ Performing Arts Academy, Bengaluru</span>
          <span><a href="tel:+916366109865">063661 09865</a> · <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></span>
        </div>
      </div>
    </footer>
  );
}
