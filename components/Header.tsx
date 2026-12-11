'use client';
import { useEffect, useState } from 'react';
import { NAV } from './data';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  useEffect(() => {
    const ids = NAV.map((n) => n.href);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => { const el = document.querySelector(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  useEffect(() => { document.documentElement.style.overflow = open ? 'hidden' : ''; }, [open]);
  return (
    <>
      <header className="header">
        <div className="wrap">
          <a href="#home" className="logo" aria-label="JJ Performing Arts Academy home">
            <img src="/logo-light.png" alt="JJ Performing Arts Academy" width={1370} height={634} />
          </a>
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className={active === n.href ? 'active' : ''}>{n.label}</a>
            ))}
            <a href="#contact" className="btn btn-primary sweep">Join Us</a>
          </nav>
          <button className={`burger ${open ? 'open' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
      {open && (
        <div className="mobile-menu" onClick={() => setOpen(false)}>
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </div>
      )}
    </>
  );
}
