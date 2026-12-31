import { useEffect, useState } from 'react';
import { ToolNavbar } from '@/components/tools/ToolNavbar';
import { Footer } from './FaqAndFooter';
import { ContactPanel } from './ContactPanel';
import { saveSignup } from '../data/adminStorage';
import {
  MAX_NAME_LENGTH,
  validateSignupFields,
} from '../lib/supabase';
import { supabase } from '../lib/supabaseClient';

export function AdminPage({
  onBack,
  initialTab = 'signup',
  initialAdminTab = 'signups',
  onNavigateAdmin,
  contactOnly = false,
  signupOnly = false,
}) {
  const isDashboard = !contactOnly && !signupOnly;
  const [tab, setTab] = useState(
    contactOnly ? 'contact' : signupOnly ? 'signup' : initialTab
  );
  const [submitted, setSubmitted] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Admin dashboard state
  const [adminTab, setAdminTab] = useState(initialAdminTab);
  const [signups, setSignups] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loadingDashboard, setLoadingDashboard] = useState(false);
  const [dashboardError, setDashboardError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setAdminTab(initialAdminTab);
    setSearchQuery('');
  }, [initialAdminTab]);

  useEffect(() => {
    setTab(contactOnly ? 'contact' : signupOnly ? 'signup' : initialTab);
    setSubmitted(null);
    setErrorMsg(null);
  }, [initialTab, contactOnly, signupOnly]);

  const fetchDashboardData = async () => {
    setLoadingDashboard(true);
    setDashboardError(null);
    try {
      const [signupsRes, contactsRes] = await Promise.all([
        supabase
          .from('signups')
          .select('id, full_name, email, role, created_at')
          .order('created_at', { ascending: false }),
        supabase
          .from('contacts')
          .select('id, full_name, email, phone, message, created_at')
          .order('created_at', { ascending: false }),
      ]);

      if (signupsRes.error) {
        setDashboardError(signupsRes.error.message);
      } else {
        setSignups(signupsRes.data ?? []);
      }

      if (contactsRes.error) {
        setDashboardError((prev) =>
          prev ? `${prev} | ${contactsRes.error.message}` : contactsRes.error.message
        );
      } else {
        setContacts(contactsRes.data ?? []);
      }
    } catch (err) {
      setDashboardError(err?.message || 'Failed to load admin records.');
    } finally {
      setLoadingDashboard(false);
    }
  };

  useEffect(() => {
    if (isDashboard) {
      fetchDashboardData();
    }
  }, [isDashboard]);

  // Signup form state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupRole, setSignupRole] = useState('Homeowner');
  const [signupErrors, setSignupErrors] = useState({});

  useEffect(() => {
    if (isDashboard) {
      document.title =
        adminTab === 'contacts'
          ? 'Admin — Contacts | BuildProPilot'
          : 'Admin — Signups | BuildProPilot';
      return;
    }
    document.title =
      tab === 'signup'
        ? 'Sign up | BuildProPilot'
        : 'Contact | BuildProPilot';
  }, [tab, isDashboard, adminTab]);

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(null);
    setErrorMsg(null);

    const fieldErrors = validateSignupFields({
      fullName: signupName,
      email: signupEmail,
      password: signupPassword,
    });
    if (fieldErrors) {
      setSignupErrors(fieldErrors);
      return;
    }

    setSignupErrors({});
    setIsSubmitting(true);

    const name = signupName.trim();
    const email = signupEmail.trim();

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: signupPassword,
        options: {
          data: {
            full_name: name,
            role: signupRole,
          },
        },
      });

      if (error) {
        setErrorMsg(error.message);
        return;
      }

      if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        setSignupErrors((prev) => ({
          ...prev,
          email: 'An account with this email already exists.',
        }));
        return;
      }

      saveSignup({
        name,
        email,
        address: signupRole,
      });

      const needsConfirmation = !data.session;
      setSubmitted(
        needsConfirmation
          ? `Account created for ${name} (${email}). Please check your email to confirm.`
          : `Account created for ${name} (${email}).`
      );
      setSignupName('');
      setSignupEmail('');
      setSignupPassword('');
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to sign up right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const q = searchQuery.trim().toLowerCase();
  const filteredSignups = signups.filter((item) => {
    if (!q) return true;
    return (
      (item.full_name || '').toLowerCase().includes(q) ||
      (item.email || '').toLowerCase().includes(q) ||
      (item.role || '').toLowerCase().includes(q)
    );
  });

  const filteredContacts = contacts.filter((item) => {
    if (!q) return true;
    return (
      (item.full_name || '').toLowerCase().includes(q) ||
      (item.email || '').toLowerCase().includes(q) ||
      (item.phone || '').toLowerCase().includes(q) ||
      (item.message || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="adminPage">
      {contactOnly ? (
        // The wrapper is the sticky element: a sticky header cannot leave its own parent.
        <div className="tool-page sticky top-0 z-40 min-h-0">
          <ToolNavbar />
        </div>
      ) : (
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
              width={325}
              height={66}
            />
            {isDashboard && <span className="adminBadge">Admin</span>}
          </a>
          <button type="button" className="adminBack" onClick={onBack}>
            ← Back to website
          </button>
        </div>
      )}

      {isDashboard ? (
        <main className="adminMain">
          <div className="adminHead">
            <div>
              <h1>{adminTab === 'signups' ? 'Signed up users' : 'Contact messages'}</h1>
              <p>
                {adminTab === 'signups'
                  ? 'Live list of accounts created via BuildProPilot.'
                  : 'Live messages submitted via the Contact form.'}
              </p>
            </div>
            <div className="adminStats">
              <div>
                <b>{signups.length}</b>
                <span>Signups</span>
              </div>
              <div>
                <b>{contacts.length}</b>
                <span>Contacts</span>
              </div>
            </div>
          </div>

          <div className="adminControls">
            <div className="adminTabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={adminTab === 'signups'}
                aria-pressed={adminTab === 'signups'}
                onClick={() => {
                  setAdminTab('signups');
                  setSearchQuery('');
                  onNavigateAdmin?.('signups');
                }}
              >
                Signups ({signups.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={adminTab === 'contacts'}
                aria-pressed={adminTab === 'contacts'}
                onClick={() => {
                  setAdminTab('contacts');
                  setSearchQuery('');
                  onNavigateAdmin?.('contacts');
                }}
              >
                Contacts ({contacts.length})
              </button>
            </div>

            <div className="adminActions">
              <input
                type="search"
                placeholder={
                  adminTab === 'signups'
                    ? 'Search by name, email, or role...'
                    : 'Search by name, email, phone, or message...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="button"
                className="adminClear"
                onClick={fetchDashboardData}
                disabled={loadingDashboard}
              >
                {loadingDashboard ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </div>

          {dashboardError && (
            <div
              className="adminNotice"
              role="alert"
              style={{
                background: '#fef2f2',
                borderColor: '#fecaca',
                color: '#b91c1c',
              }}
            >
              {dashboardError}
            </div>
          )}

          {adminTab === 'signups' ? (
            loadingDashboard && signups.length === 0 ? (
              <div className="adminEmpty">
                <h3>Loading signups...</h3>
                <p>Fetching records from Supabase.</p>
              </div>
            ) : filteredSignups.length === 0 ? (
              <div className="adminEmpty">
                <h3>No signups found</h3>
                <p>
                  {q
                    ? 'Try a different search term.'
                    : 'New accounts from /signup will appear here.'}
                </p>
              </div>
            ) : (
              <div className="adminTableWrap">
                <table className="adminTable">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Signed up</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSignups.map((row) => (
                      <tr key={row.id}>
                        <td>{row.full_name || '—'}</td>
                        <td>{row.email}</td>
                        <td>{row.role}</td>
                        <td className="adminTime">
                          {row.created_at
                            ? new Date(row.created_at).toLocaleString()
                            : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : loadingDashboard && contacts.length === 0 ? (
            <div className="adminEmpty">
              <h3>Loading contact messages...</h3>
              <p>Fetching records from Supabase.</p>
            </div>
          ) : filteredContacts.length === 0 ? (
            <div className="adminEmpty">
              <h3>No contact messages found</h3>
              <p>
                {q
                  ? 'Try a different search term.'
                  : 'Submissions from /contact will appear here.'}
              </p>
            </div>
          ) : (
            <div className="adminTableWrap">
              <table className="adminTable">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Message</th>
                    <th>Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContacts.map((row) => (
                    <tr key={row.id}>
                      <td>{row.full_name || '—'}</td>
                      <td>{row.email}</td>
                      <td>{row.phone || '—'}</td>
                      <td>{row.message}</td>
                      <td className="adminTime">
                        {row.created_at
                          ? new Date(row.created_at).toLocaleString()
                          : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      ) : tab === 'contact' ? (
        <main className="adminAuthMain">
          <ContactPanel formTitle="h1" />
        </main>
      ) : (
        <main className="adminAuthMain">
          <div className="authSplitGrid">
            <div className="contactInfo">
              <small>BuildProPilot · Free account</small>
              <h2>
                Start planning with clear property numbers.
              </h2>
              <p>
                Save feasibility reports, compare renovation scopes, and track buyer shortlists in one place.
              </p>

              <div className="contactMeta">
                <div>
                  <b>Email</b>
                  <span>contact@buildpropilot.com</span>
                </div>
                <div>
                  <b>Phone</b>
                  <a href="tel:+14158004936">+1 415-800-4936</a>
                </div>
                <div>
                  <b>Built for</b>
                  <span>Homeowners, real estate agents &amp; brokerages</span>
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
                key="signup"
                className="adminForm"
                autoComplete="off"
                noValidate
                onSubmit={handleSignupSubmit}
              >
                <small>BuildProPilot</small>
                <h1>Create your account</h1>
                <p>Sign up to access property feasibility tools and project planning.</p>

                <label>
                  Full name <span className="reqStar">*</span>
                  <input
                    type="text"
                    name="signup_name"
                    required
                    autoComplete="off"
                    placeholder="Enter your name"
                    className={signupErrors.fullName ? 'fieldInvalid' : undefined}
                    aria-invalid={Boolean(signupErrors.fullName)}
                    value={signupName}
                    onChange={(e) => {
                      setSignupName(e.target.value);
                      if (signupErrors.fullName) {
                        setSignupErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                  />
                  {signupErrors.fullName && (
                    <span className="fieldError" role="alert">
                      {signupErrors.fullName}
                    </span>
                  )}
                </label>

                <label>
                  Email address <span className="reqStar">*</span>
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
                    className={signupErrors.email ? 'fieldInvalid' : undefined}
                    aria-invalid={Boolean(signupErrors.email)}
                    value={signupEmail}
                    onChange={(e) => {
                      setSignupEmail(e.target.value);
                      if (signupErrors.email) {
                        setSignupErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                  />
                  {signupErrors.email && (
                    <span className="fieldError" role="alert">
                      {signupErrors.email}
                    </span>
                  )}
                </label>

                <label>
                  Password <span className="reqStar">*</span>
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
                    className={signupErrors.password ? 'fieldInvalid' : undefined}
                    aria-invalid={Boolean(signupErrors.password)}
                    value={signupPassword}
                    onChange={(e) => {
                      setSignupPassword(e.target.value);
                      if (signupErrors.password) {
                        setSignupErrors((prev) => ({ ...prev, password: undefined }));
                      }
                    }}
                  />
                  {signupErrors.password && (
                    <span className="fieldError" role="alert">
                      {signupErrors.password}
                    </span>
                  )}
                </label>

                <label>
                  I am a <span className="reqStar">*</span>
                  <select
                    value={signupRole}
                    onChange={(e) => setSignupRole(e.target.value)}
                  >
                    <option value="Homeowner">Homeowner</option>
                    <option value="Real estate agent">Real estate agent</option>
                    <option value="Brokerage / Team">Brokerage / Team</option>
                  </select>
                </label>

                <button
                  type="submit"
                  className="primary adminSubmit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Signing up...' : 'Sign up →'}
                </button>
              </form>
            </div>
          </div>
        </main>
      )}

      {contactOnly && <Footer />}
    </div>
  );
}
