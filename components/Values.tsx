import { VALUES, PROGRAMS } from './data';
import Aurora from './Aurora';
import Reveal from './Reveal';
import Tilt from './Tilt';

export default function Values() {
  return (
    <section id="values" className="frame values">
      <Aurora />
      <div className="wrap values-body">
        <div className="mission">
          <Reveal><h2 className="script sweep-text">Where every artist finds a place to begin, grow and thrive</h2></Reveal>
        </div>
        <div className="vgrid">
          {VALUES.map(([t, d], i) => (
            <Tilt key={t} className="vcard glass sweep" delay={i * 0.07}>
              <img className="vimg" src={PROGRAMS[i].img} alt="" loading="lazy" />
              <span className="big" aria-hidden="true">{t[0]}</span>
              <div><h3>{t}</h3><p>{d}</p></div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
