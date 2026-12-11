'use client';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Reveal from './Reveal';

gsap.registerPlugin(ScrollTrigger, useGSAP);
const STATS = [
  { to: 100, dec: 0, suffix: '%', label: 'Creative environment' },
  { to: 15, dec: 0, suffix: '+', label: 'Workshops planned yearly' },
  { to: 4.9, dec: 1, suffix: '', label: 'Mentor feedback score' },
];

export default function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>('[data-count]', root.current).forEach((el) => {
      const to = parseFloat(el.dataset.count!), dec = parseInt(el.dataset.dec!), suf = el.dataset.suffix!;
      const o = { v: 0 };
      gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => { el.textContent = o.v.toFixed(dec) + suf; } });
    });
    // image flip-in: portrait rotates from edge-on into place
    gsap.fromTo('.portrait', { rotateY: -70, transformPerspective: 1400, transformOrigin: 'left center', opacity: 0 },
      { rotateY: 0, opacity: 1, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } });
    gsap.fromTo('.portrait img', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
  }, { scope: root });

  return (
    <section id="about" className="frame about" ref={root}>
      <div className="wrap" style={{ height: '100%', minHeight: 0 }}>
        <div className="about-grid">
          <figure className="portrait sweep">
            <img src="/media/jagdish.webp" alt="Jagdish Gehlot, MD and Founder" loading="lazy" />
            <blockquote className="quote glass">
              <p>“Art isn’t just about performance, it’s about passion, discipline and self-discovery. My purpose is to create a space where others can shine.”</p>
              <cite>Jagdish Gehlot, Founder</cite>
            </blockquote>
          </figure>
          <div className="about-copy">
            <Reveal><h2 className="h2 script">Learning Begins <em>With Us</em></h2></Reveal>
            <Reveal delay={0.1}><p className="lead">Every note sung, every step danced, every word spoken on stage is a journey of self-discovery. A joyful, structured space where every age and level grows in skill, confidence and discipline.</p></Reveal>
            <div className="stats">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={0.15 + i * 0.08} className="stat glass">
                  <strong data-count={s.to} data-dec={s.dec} data-suffix={s.suffix}>0{s.suffix}</strong>
                  <span>{s.label}</span>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3} className="chips">
              {['Music', 'Dance', 'Theatre', 'Fitness', 'All ages', 'All levels'].map((c) => <span className="chip" key={c}>{c}</span>)}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
