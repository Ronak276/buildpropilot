import { useState } from 'react';
import { saveContact } from '../data/adminStorage';
import {
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  submitContact,
  validateContactFields,
} from '../lib/supabase';
import { Icon } from './Icon';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSent(null);
    setErrorMsg(null);

    const errors = validateContactFields({
      fullName: name,
      email,
      phone,
      message,
    });
    if (errors) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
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
            noValidate
            onSubmit={handleSubmit}
          >
            <label>
              Full name <span className="reqStar">*</span>
              <input
                type="text"
                name="home_contact_name"
                required
                maxLength={MAX_NAME_LENGTH}
                autoComplete="off"
                placeholder="Enter your name"
                className={fieldErrors.fullName ? 'fieldInvalid' : undefined}
                aria-invalid={Boolean(fieldErrors.fullName)}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (fieldErrors.fullName) {
                    setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                  }
                }}
              />
              {fieldErrors.fullName && (
                <span className="fieldError" role="alert">
                  {fieldErrors.fullName}
                </span>
              )}
            </label>

            <label>
              Email address <span className="reqStar">*</span>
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
                className={fieldErrors.email ? 'fieldInvalid' : undefined}
                aria-invalid={Boolean(fieldErrors.email)}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) {
                    setFieldErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
              />
              {fieldErrors.email && (
                <span className="fieldError" role="alert">
                  {fieldErrors.email}
                </span>
              )}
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
                className={fieldErrors.phone ? 'fieldInvalid' : undefined}
                aria-invalid={Boolean(fieldErrors.phone)}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (fieldErrors.phone) {
                    setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                  }
                }}
              />
              {fieldErrors.phone && (
                <span className="fieldError" role="alert">
                  {fieldErrors.phone}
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
                className={fieldErrors.message ? 'fieldInvalid' : undefined}
                aria-invalid={Boolean(fieldErrors.message)}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (fieldErrors.message) {
                    setFieldErrors((prev) => ({ ...prev, message: undefined }));
                  }
                }}
              />
              <span className="charCount">
                {message.length} / {MAX_MESSAGE_LENGTH}
              </span>
              {fieldErrors.message && (
                <span className="fieldError" role="alert">
                  {fieldErrors.message}
                </span>
              )}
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
