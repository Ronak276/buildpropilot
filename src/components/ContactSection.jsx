import { useState } from 'react';
import { saveContact } from '../data/adminStorage';
import { submitContact } from '../lib/supabase';
import { Icon } from './Icon';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSent(null);
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      await submitContact({
        fullName: name,
        email,
        phone,
        message,
      });
      saveContact({ name, email, topic: message });
      setSent(`Thanks ${name.trim()}! We received your message and will reply to ${email.trim()}.`);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to send message right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="extra">
      <div className="contactGrid">
        <div className="contactInfo">
          <small>07 / Contact</small>
          <h2>Let&rsquo;s talk about your project.</h2>
          <p>
            Have a question about pricing, team plans, or a property report? Send us a
            message and we&rsquo;ll get back to you.
          </p>

          <div className="contactMeta">
            <div>
              <b>Email</b>
              <span>hello@buildpropilot.com</span>
            </div>
            <div>
              <b>Support hours</b>
              <span>Mon – Fri · 9:00 AM – 6:00 PM</span>
            </div>
            <div>
              <b>For</b>
              <span>Homeowners, real estate agents &amp; brokerages</span>
            </div>
          </div>
        </div>

        <div className="contactCard">
          {sent && (
            <div className="adminNotice" role="status">
              {sent}
            </div>
          )}

          {errorMsg && (
            <div
              className="adminNotice"
              role="alert"
              style={{
                background: '#fef2f2',
                borderColor: '#fecaca',
                color: '#b91c1c',
              }}
            >
              {errorMsg}
            </div>
          )}

          <form
            className="adminForm"
            autoComplete="off"
            onSubmit={handleSubmit}
          >
            <label>
              Full name
              <input
                type="text"
                name="home_contact_name"
                required
                autoComplete="off"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label>
              Email address
              <input
                type="email"
                name="home_contact_email"
                required
                readOnly
                onFocus={(e) => {
                  e.currentTarget.readOnly = false;
                }}
                autoComplete="off"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label>
              Phone (optional)
              <input
                type="tel"
                name="home_contact_phone"
                readOnly
                onFocus={(e) => {
                  e.currentTarget.readOnly = false;
                }}
                autoComplete="off"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>

            <label>
              Message
              <textarea
                rows={4}
                required
                placeholder="Tell us what you need help with..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>

            <button
              type="submit"
              className="primary adminSubmit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send message'} <Icon name="ArrowRight" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
