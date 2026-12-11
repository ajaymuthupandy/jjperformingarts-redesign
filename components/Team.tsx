'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { TEAM } from './data';
import Reveal from './Reveal';

export default function Team() {
  const [on, setOn] = useState<number | null>(null);
  return (
    <section id="team" className="frame team">
      <div className="wrap team-body">
        <div className="team-intro">
          <Reveal><h2 className="h2 script">The Mentors <em>Behind</em> the Magic</h2></Reveal>
          <Reveal delay={0.1}><p>Hover or tap a card to meet them.</p></Reveal>
        </div>
        <div className="tgrid">
          {TEAM.map((m, i) => (
            <motion.div key={m.name} className={`flip ${on === i ? 'on' : ''}`} tabIndex={0} role="button" aria-label={`${m.name}, ${m.role}`}
              onClick={() => setOn(on === i ? null : i)}
              initial={{ opacity: 0, rotateY: -90 }} whileInView={{ opacity: 1, rotateY: 0 }}
              viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}>
              <div className="flip-inner">
                <div className="face front">
                  <img src={m.img} alt={m.name} loading="lazy" className={m.cut ? 'cut' : ''} />
                  <div className="who"><h3>{m.name}</h3><span>{m.role}</span></div>
                </div>
                <div className="face back">
                  <span className="blob" />
                  <div className="who" style={{ position: 'relative' }}><h3>{m.name}</h3><span>{m.role}</span></div>
                  <p style={{ position: 'relative' }}>{m.bio}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
