import { useState } from 'react';
import { Link } from 'react-router';
import { SOCIAL_LINKS } from '../config/socials';
import { saveContact } from '../data/adminStorage';
import { trackEvent } from '../lib/analytics';
import { sendFormNotification } from '../lib/formsApi';
import {
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  submitContact,
  validateContactFields,
} from '../lib/supabase';

/**
 * Contact details and form. Used on /contact and at the end of the home page,
 * so both always look and work the same. `formTitle` is the heading tag above the form.
 */
export function ContactPanel({ formTitle: Title = 'h3' }) {
  const IntroTitle = Title === 'h1' ? 'h1' : 'h2';
  const FormTitle = Title === 'h1' ? 'h2' : Title;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(null);
    setErrorMsg(null);

    const found = validateContactFields({ fullName: name, email, phone, message });
    if (found) {
      setErrors(found);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const sender = { name: name.trim(), email: email.trim() };
    const cleanPhone = phone.trim();
    const fullMessage = cleanPhone
      ? `${message.trim()}\n\nPhone: ${cleanPhone}`
      : message.trim();

    try {
      await submitContact({ fullName: sender.name, email: sender.email, phone, message });
      await sendFormNotification({
        name: sender.name,
        email: sender.email,
        message: fullMessage,
      }).catch((err) => console.warn('Form notification failed:', err));
      saveContact({ ...sender, topic: message });
      trackEvent('contact_form_submit', { source: window.location.pathname });
      trackEvent('generate_lead', { form: 'contact' });
      setSubmitted(`Message received from ${sender.name}. We will reach out at ${sender.email}.`);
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
    <div className="authSplitGrid">
      <div className="contactInfo">
        <small>Get in touch</small>
        <IntroTitle>Let&rsquo;s talk about your project.</IntroTitle>
        <p>
          Have a question about pricing, team plans, or a property report? Send us a message and
          we&rsquo;ll get back to you.
        </p>

        <div className="contactMeta">
          <div>
            <b>Email</b>
            <a
              href="mailto:contact@buildpropilot.com"
              onClick={() => trackEvent('email_click', { target: 'contact@buildpropilot.com' })}
            >
              contact@buildpropilot.com
            </a>
          </div>
          <div>
            <b>Phone</b>
            <a
              href="tel:+14158004936"
              onClick={() => trackEvent('phone_click', { target: '+14158004936' })}
            >
              +1 415-800-4936
            </a>
          </div>
          <div>
            <b>Built for</b>
            <span>Homeowners, real estate agents &amp; brokerages</span>
          </div>
          <div>
            <b>Follow us</b>
            <div className="socialLinks">
              {SOCIAL_LINKS.map(({ name, href, icon: SocialIcon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span>{name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="adminCard">
        {submitted && (
          <div className="adminNotice" role="status">
            {submitted}
          </div>
        )}

        {errorMsg && (
          <div
            className="adminNotice"
            role="alert"
            style={{ background: '#fef2f2', borderColor: '#fecaca', color: '#b91c1c' }}
          >
            {errorMsg}
          </div>
        )}

        <form
          className="adminForm"
          noValidate
          onSubmit={handleSubmit}
        >
          <small>Get in touch</small>
          <FormTitle>Contact us</FormTitle>
          <p>Have a question about pricing, teams, or a property? Send us a message.</p>

          <label>
            Full name <span className="reqStar">*</span>
            <input
              type="text"
              name="name"
              required
              maxLength={MAX_NAME_LENGTH}
              autoComplete="name"
              placeholder="Enter your name"
              className={errors.fullName ? 'fieldInvalid' : undefined}
              aria-invalid={Boolean(errors.fullName)}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.fullName) {
                  setErrors((prev) => ({ ...prev, fullName: undefined }));
                }
              }}
            />
            {errors.fullName && (
              <span className="fieldError" role="alert">
                {errors.fullName}
              </span>
            )}
          </label>

          <label>
            Email address <span className="reqStar">*</span>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className={errors.email ? 'fieldInvalid' : undefined}
              aria-invalid={Boolean(errors.email)}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
            />
            {errors.email && (
              <span className="fieldError" role="alert">
                {errors.email}
              </span>
            )}
          </label>

          <label>
            Phone (optional)
            <input
              type="tel"
              name="tel"
              autoComplete="tel"
              placeholder="(415) 555-0123"
              className={errors.phone ? 'fieldInvalid' : undefined}
              aria-invalid={Boolean(errors.phone)}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) {
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }
              }}
            />
            {errors.phone && (
              <span className="fieldError" role="alert">
                {errors.phone}
              </span>
            )}
          </label>

          <label>
            Message <span className="reqStar">*</span>
            <textarea
              rows={4}
              required
              maxLength={MAX_MESSAGE_LENGTH}
              placeholder="Tell us what you need help with..."
              className={errors.message ? 'fieldInvalid' : undefined}
              aria-invalid={Boolean(errors.message)}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) {
                  setErrors((prev) => ({ ...prev, message: undefined }));
                }
              }}
            />
            <span className="charCount">
              {message.length} / {MAX_MESSAGE_LENGTH}
            </span>
            {errors.message && (
              <span className="fieldError" role="alert">
                {errors.message}
              </span>
            )}
          </label>

          <button
            type="submit"
            className="primary adminSubmit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Send message →'}
          </button>
          <p className="charCount" style={{ textAlign: 'center', marginTop: '10px', marginBottom: 0 }}>
            We reply within 1 working day. · <Link to="/privacy">Privacy Policy</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
