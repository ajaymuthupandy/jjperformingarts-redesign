'use client';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PROGRAMS } from './data';
import Aurora from './Aurora';

gsap.registerPlugin(ScrollTrigger, useGSAP);
const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const layers = q('.spot-layer') as HTMLElement[];
    const flash = q('.spot-flash')[0] as HTMLElement;
    const sweep = q('.spot-sweep')[0] as HTMLElement;
    const zoom = q('.spot-zoom')[0] as HTMLElement;
    const n = PROGRAMS.length;

    // decode every program image up front so no reveal waits on image decoding
    (q('.spot-layer img') as HTMLImageElement[]).forEach((im) => im.decode?.().catch(() => {}));

    // only transform + opacity are animated below: both run on the GPU, so reveals stay smooth
    layers.forEach((l, i) => gsap.set(l, { autoAlpha: i === 0 ? 1 : 0, scale: 1, zIndex: i === 0 ? 2 : 1 }));
    gsap.set(sweep, { xPercent: -160 });
    gsap.set(flash, { scale: 0.2, autoAlpha: 0 });

    // entrance: the frame rises in once
    gsap.from(q('.spot-frame'), { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.2 });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let current = 0, z = 3;
    let active: gsap.core.Timeline | null = null;
    const show = (k: number) => {
      if (k === current) return;
      current = k;
      active?.kill(); // cancel the running reveal completely, including its cleanup
      const layer = layers[k];
      gsap.set(layer, { zIndex: ++z });
      active = gsap.timeline({
        onComplete: () => layers.forEach((l, i) => i !== k && gsap.set(l, { autoAlpha: 0 })),
      })
        // spotlight flash opens from the centre…
        .fromTo(flash, { scale: 0.2, autoAlpha: 0.9 }, { scale: 2.6, autoAlpha: 0, duration: 0.9, ease: 'power2.out' }, 0)
        // …while the new program fades up and settles from a slight zoom
        .fromTo(layer, { autoAlpha: 0, scale: 1.12 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'power3.out' }, 0.05)
        .fromTo(sweep, { xPercent: -160 }, { xPercent: 260, duration: 0.9, ease: 'power2.inOut' }, 0.2);
    };

    // Pinned: a short hold that steps through every program; the whole image group also zooms gently
    // with the scroll, so something always moves while the visitor scrolls.
    const headerH = () => (document.querySelector('.header') as HTMLElement)?.offsetHeight || 0;
    gsap.timeline({
      scrollTrigger: {
        trigger: root.current,
        start: () => `top top+=${headerH()}`,
        end: () => `+=${(n - 1) * window.innerHeight * 0.4}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => show(Math.min(n - 1, Math.floor(self.progress * n))),
      },
    }).fromTo(zoom, { scale: 1 }, { scale: 1.08, ease: 'none' });
  }, { scope: root });

  return (
    <section id="home" className="frame hero" ref={root}>
      <div className="hero-bg"><img src="/media/hero.webp" alt="" fetchPriority="high" /></div>
      <Aurora />
      <div className="wrap">
        <div className="hero-grid">
          <h1 className="hero-title script">
            {['JJ Performing', 'Arts Academy'].map((t, i) => (
              <motion.span key={t} className="line sweep-text"
                initial={{ opacity: 0, y: 36, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.1, delay: 0.1 + i * 0.18, ease }}>
                {t}
              </motion.span>
            ))}
          </h1>

          <div className="spot-stage">
            <div className="spot-glow" />
            <div className="spot-frame">
              <div className="spot-zoom">
                {PROGRAMS.map((p, i) => (
                  <div className="spot-layer" key={p.id}>
                    <img src={p.img} alt={p.title} decoding="async" fetchPriority={i === 0 ? 'high' : 'auto'} />
                  </div>
                ))}
              </div>
              <span className="spot-flash" aria-hidden="true" />
              <span className="spot-sweep" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
