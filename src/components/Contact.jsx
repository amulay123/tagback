import { useState } from 'react';
import { SUPPORT_EMAIL, WHATSAPP_URL } from '../config.js';
import { MailIcon, WhatsAppIcon } from './Icons.jsx';

const VOLUMES = ['Under 10,000', '10,000 – 50,000', '50,000 – 100,000', 'Over 100,000'];

// Netlify Forms accepts a URL-encoded POST to any page of the site, as long as
// it carries the form's name ("form-name"). The hidden copy of this form in
// index.html is what registers it with Netlify at deploy time.
async function submitToNetlify(form) {
  const body = new URLSearchParams(new FormData(form)).toString();
  const res = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!res.ok) throw new Error(`Form submission failed: ${res.status}`);
}

function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('sending');
    try {
      await submitToNetlify(event.currentTarget);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-done" role="status">
        <h3>Thanks, we've got it.</h3>
        <p>We'll be in touch with pricing and a sample batch of codes for your line.</p>
      </div>
    );
  }

  return (
    <form
      className="fgrid"
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>Leave this empty <input name="bot-field" /></label>
      </p>
      <label className="field">Full name<input type="text" name="name" autoComplete="name" /></label>
      <label className="field">Company<input type="text" name="company" autoComplete="organization" /></label>
      <label className="field">Work email<input type="email" name="email" autoComplete="email" /></label>
      <label className="field">Country<input type="text" name="country" autoComplete="country-name" /></label>
      <label className="field full">
        Bags made per year
        <select name="volume">
          {VOLUMES.map((v) => <option key={v}>{v}</option>)}
        </select>
      </label>
      <label className="field full">Anything we should know?<textarea name="message" rows={3} /></label>
      {status === 'error' && (
        <p className="form-error full" role="alert">
          Something went wrong sending the form. Please try again, or email us at {SUPPORT_EMAIL}.
        </p>
      )}
      <button className="submit full" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Request pricing and samples'}
      </button>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="secb">
      <div className="wrap">
        <div className="cbox">
          <div className="contact-copy">
            <h2 className="h2 contact-title">Put TagBack on your next production run.</h2>
            <p className="contact-lead">
              Tell us about your bags and volumes. We'll send pricing and a sample batch of codes to test on your line.
            </p>
            <div className="contact-btns">
              <a className="btn btn-dark" href={WHATSAPP_URL} target="_blank" rel="noopener">
                <WhatsAppIcon />Chat on WhatsApp
              </a>
              <a className="btn btn-light" href={`mailto:${SUPPORT_EMAIL}?subject=TagBack%20enquiry`}>
                <MailIcon />{SUPPORT_EMAIL}
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
