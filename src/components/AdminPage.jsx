import { useEffect, useState } from 'react';
import { saveContact, saveSignup } from '../data/adminStorage';

export function AdminPage({
  onBack,
  initialTab = 'signup',
  contactOnly = false,
  signupOnly = false,
}) {
  const [tab, setTab] = useState(
    contactOnly ? 'contact' : signupOnly ? 'signup' : initialTab
  );
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    setTab(contactOnly ? 'contact' : signupOnly ? 'signup' : initialTab);
    setSubmitted(null);
  }, [initialTab, contactOnly, signupOnly]);

  // Signup form state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupRole, setSignupRole] = useState('Homeowner');

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  useEffect(() => {
    document.title =
      tab === 'signup'
        ? 'Sign up | BuildProPilot'
        : 'Contact | BuildProPilot';
  }, [tab]);

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    saveSignup({
      name: signupName,
      email: signupEmail,
      address: signupRole,
    });
    setSubmitted(`Account created for ${signupName.trim()} (${signupEmail.trim()}).`);
    setSignupName('');
    setSignupEmail('');
    setSignupPassword('');
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    saveContact({
      name: contactName,
      email: contactEmail,
      topic: contactMessage,
    });
    setSubmitted(`Message received from ${contactName.trim()}. We will reach out at ${contactEmail.trim()}.`);
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setContactMessage('');
  };

  return (
    <div className="adminPage">
      <div className="adminBar">
        <a
          className="brand"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
        >
          <img
            className="pilotLogo"
            src="/buildpropilot-logo.svg"
            alt="BuildProPilot"
          />
        </a>
        <button type="button" className="adminBack" onClick={onBack}>
          ← Back to website
        </button>
      </div>

      <main className="adminAuthMain">
        <div className="adminCard">
          {!contactOnly && !signupOnly && (
            <div className="adminTabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'signup'}
                aria-pressed={tab === 'signup'}
                onClick={() => {
                  setTab('signup');
                  setSubmitted(null);
                }}
              >
                Sign up
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'contact'}
                aria-pressed={tab === 'contact'}
                onClick={() => {
                  setTab('contact');
                  setSubmitted(null);
                }}
              >
                Contact
              </button>
            </div>
          )}

          {submitted && (
            <div className="adminNotice" role="status">
              {submitted}
            </div>
          )}

          {tab === 'signup' ? (
            <form
              key="signup"
              className="adminForm"
              autoComplete="off"
              onSubmit={handleSignupSubmit}
            >
              <small>BuildProPilot</small>
              <h1>Create your account</h1>
              <p>Sign up to access property feasibility tools and project planning.</p>

              <label>
                Full name
                <input
                  type="text"
                  name="signup_name"
                  required
                  autoComplete="off"
                  placeholder="Enter your name"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  name="signup_email"
                  required
                  readOnly
                  onFocus={(e) => {
                    e.currentTarget.readOnly = false;
                  }}
                  autoComplete="off"
                  placeholder="you@example.com"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  name="signup_pass"
                  required
                  minLength={6}
                  readOnly
                  onFocus={(e) => {
                    e.currentTarget.readOnly = false;
                  }}
                  autoComplete="new-password"
                  placeholder="Minimum 6 characters"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                />
              </label>

              <label>
                I am a
                <select
                  value={signupRole}
                  onChange={(e) => setSignupRole(e.target.value)}
                >
                  <option value="Homeowner">Homeowner</option>
                  <option value="Real estate agent">Real estate agent</option>
                  <option value="Brokerage / Team">Brokerage / Team</option>
                </select>
              </label>

              <button type="submit" className="primary adminSubmit">
                Sign up →
              </button>
            </form>
          ) : (
            <form
              key="contact"
              className="adminForm"
              autoComplete="off"
              onSubmit={handleContactSubmit}
            >
              <small>Get in touch</small>
              <h1>Contact us</h1>
              <p>Have a question about pricing, teams, or a property? Send us a message.</p>

              <label>
                Full name
                <input
                  type="text"
                  name="contact_name"
                  required
                  autoComplete="off"
                  placeholder="Enter your name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  name="contact_email"
                  required
                  readOnly
                  onFocus={(e) => {
                    e.currentTarget.readOnly = false;
                  }}
                  autoComplete="off"
                  placeholder="you@example.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                />
              </label>

              <label>
                Phone (optional)
                <input
                  type="tel"
                  name="contact_phone"
                  readOnly
                  onFocus={(e) => {
                    e.currentTarget.readOnly = false;
                  }}
                  autoComplete="off"
                  placeholder="+91 98765 43210"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                />
              </label>

              <label>
                Message
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us what you need help with..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                />
              </label>

              <button type="submit" className="primary adminSubmit">
                Send message →
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
