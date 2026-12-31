import { Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { isAdminUser, validateLoginFields } from '../lib/supabase';
import { supabase } from '../lib/supabaseClient';

/**
 * Admin login page backed by Supabase Auth.
 */
export function AdminLoginPage({ onBack, onLoginSuccess, initialNotice = null }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [errorMsg, setErrorMsg] = useState(initialNotice);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Admin Login | BuildProPilot';
  }, []);

  useEffect(() => {
    if (initialNotice) {
      setErrorMsg(initialNotice);
    }
  }, [initialNotice]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);

    const errors = validateLoginFields({ email, password });
    if (errors) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg(error.message);
        return;
      }

      if (!isAdminUser(data.user)) {
        await supabase.auth.signOut();
        setErrorMsg('Access denied. This account does not have admin privileges.');
        return;
      }

      onLoginSuccess?.(data.user);
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to sign in right now.');
    } finally {
      setIsSubmitting(false);
    }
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
            width={325}
            height={66}
          />
          <span className="adminBadge">Admin</span>
        </a>
        <button type="button" className="adminBack" onClick={onBack}>
          ← Back to website
        </button>
      </div>

      <main className="adminAuthMain">
        <div className="adminCard adminLoginCard">
          <div className="adminLoginIcon" aria-hidden="true">
            <ShieldCheck size={22} />
          </div>

          <form
            className="adminForm"
            autoComplete="off"
            noValidate
            onSubmit={handleSubmit}
          >
            <small>BuildProPilot Admin</small>
            <h1>Welcome back</h1>
            <p>Sign in with your admin account to view signups and contact messages.</p>

            {errorMsg && (
              <div
                className="adminNotice"
                role="alert"
                style={{
                  background: '#fef2f2',
                  borderColor: 'rgba(220, 38, 38, 0.3)',
                  color: 'rgba(185, 28, 28, 0.9)',
                }}
              >
                {errorMsg}
              </div>
            )}

            <label>
              Admin email <span className="reqStar">*</span>
              <input
                type="email"
                name="admin_login_email"
                required
                readOnly
                onFocus={(e) => {
                  e.currentTarget.readOnly = false;
                }}
                autoComplete="off"
                placeholder="admin@buildpropilot.com"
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
              Password <span className="reqStar">*</span>
              <div className="adminPassWrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="admin_login_pass"
                  required
                  readOnly
                  onFocus={(e) => {
                    e.currentTarget.readOnly = false;
                  }}
                  autoComplete="new-password"
                  placeholder="Enter your password"
                  className={fieldErrors.password ? 'fieldInvalid' : undefined}
                  aria-invalid={Boolean(fieldErrors.password)}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password) {
                      setFieldErrors((prev) => ({ ...prev, password: undefined }));
                    }
                  }}
                />
                <button
                  type="button"
                  className="adminPassToggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {fieldErrors.password && (
                <span className="fieldError" role="alert">
                  {fieldErrors.password}
                </span>
              )}
            </label>

            <button
              type="submit"
              className="primary adminSubmit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Signing in...' : 'Sign in →'}
            </button>
          </form>

          <div className="adminLoginFoot">
            <Lock size={13} aria-hidden="true" />
            <span>Protected by Supabase Auth</span>
          </div>
        </div>
      </main>
    </div>
  );
}
