'use client';
import { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { PROGRAMS } from './data';
import Reveal from './Reveal';

gsap.registerPlugin(Flip);

export default function Programs() {
  const [order, setOrder] = useState(PROGRAMS.map((p) => p.id));
  const flipState = useRef<Flip.FlipState | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  const feature = (id: string, rotate = false) => {
    if (order[0] === id) return;
    flipState.current = Flip.getState(grid.current!.querySelectorAll('.ptile'));
    setOrder((o) => rotate ? [...o.slice(1), o[0]] : o.map((x) => (x === id ? o[0] : x === o[0] ? id : x)));
  };

  useLayoutEffect(() => {
    if (!flipState.current) return;
    Flip.from(flipState.current, { duration: 0.9, ease: 'expo.inOut', absolute: true, nested: true, zIndex: 5,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0 }, { opacity: 1 }) });
    gsap.fromTo(grid.current!.querySelectorAll('.ptile.feature li'), { opacity: 0, x: -20 }, { opacity: 1, x: 0, stagger: 0.08, delay: 0.5, duration: 0.6, ease: 'power3.out' });
    flipState.current = null;
  }, [order]);

  // auto-advance while visible, stops once the visitor picks a tile
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.5 });
    io.observe(grid.current!);
    const id = setInterval(() => { if (visible && !touched.current) document.querySelector<HTMLButtonElement>('.ptile[data-pos="1"]')?.dispatchEvent(new CustomEvent('auto', { bubbles: true })); }, 5200);
    const onAuto = (e: Event) => { const t = (e.target as HTMLElement).dataset.id; if (t) feature(t, true); };
    grid.current!.addEventListener('auto', onAuto);
    const g = grid.current!;
    return () => { io.disconnect(); clearInterval(id); g.removeEventListener('auto', onAuto); };
  });

  return (
    <section id="explore" className="frame programs">
      <div className="wrap programs-body">
        <Reveal className="programs-head">
          <h2 className="h2 script">Find Your <em>Stage</em></h2>
          <p>Eleven art forms across five disciplines, taught by dedicated mentors. Tap a discipline to explore.</p>
        </Reveal>
        <div className="bento" ref={grid}>
          {PROGRAMS.map((p) => {
            const pos = order.indexOf(p.id);
            return (
              <button key={p.id} data-id={p.id} data-pos={pos} data-flip-id={p.id}
                className={`ptile sweep ${pos === 0 ? 'feature' : ''}`} style={{ gridArea: `p${pos}` }}
                onClick={() => { touched.current = true; feature(p.id); }} aria-pressed={pos === 0} aria-label={p.title}>
                <img src={p.img} alt="" loading="lazy" />
                <span className="pill glass" aria-hidden="true">↗</span>
                <div className="ptile-body">
                  <h3>{p.title}</h3>
                  <span className="mini">{p.classes.map((c) => c[0]).join(', ')}</span>
                  <ul>
                    {p.classes.map(([n, d]) => <li key={n} className="glass"><b>{n}</b><span>{d}</span></li>)}
                  </ul>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
