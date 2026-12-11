'use client';
import { useState } from 'react';
import { CONTACT, CLASSES } from './data';
import Aurora from './Aurora';
import Reveal from './Reveal';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get('name')}\nEmail: ${f.get('email')}\nInterested in: ${f.get('interest')}\n\n${f.get('message')}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Enquiry: ' + f.get('interest'))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <section id="contact" className="frame contact">
      <Aurora />
      <div className="wrap contact-grid">
        <div className="contact-info">
          <Reveal>
            <h2 className="h2 script">Discover Your <em>Passion</em></h2>
            <p className="contact-lead">Want to join, or have a question about our programs? Visit us, call, or send a message.</p>
          </Reveal>
          <Reveal delay={0.1} className="rows">
            {CONTACT.addresses.map((a, i) => <div className="row" key={a}><b>Studio {i + 1}</b><span>{a}</span></div>)}
            <div className="row"><b>Phone</b><span>{CONTACT.phones.map(([l, t], i) => <span key={t}>{i ? ' | ' : ''}<a href={`tel:${t}`}>{l}</a></span>)}</span></div>
            <div className="row"><b>Email</b><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
          </Reveal>
        </div>
        <Reveal delay={0.15} style={{ height: '100%' }}>
          <form className={`form glass ${sent ? 'has-ok' : ''}`} onSubmit={submit}>
            <div className="two">
              <label>Name<input name="name" required autoComplete="name" /></label>
              <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            </div>
            <label>What are you interested in?
              <select name="interest" defaultValue="Just Exploring">
                {CLASSES.map((c) => <option key={c}>{c}</option>)}
                <option>Just Exploring</option>
              </select>
            </label>
            <label className="grow">Message<textarea name="message" required /></label>
            <button className="btn btn-primary sweep" type="submit">Join Now</button>
            {sent && <span className="ok">Thank you! Your email app is opening to send the message.</span>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
