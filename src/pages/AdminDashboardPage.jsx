import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { AdminContactsPage } from '@/components/AdminContactsPage';
import { AdminLoginPage } from '@/components/AdminLoginPage';
import { AdminSignupsPage } from '@/components/AdminSignupsPage';
import { isAdminUser } from '@/lib/supabase';
import { supabase } from '@/lib/supabaseClient';

const IDLE_TIMEOUT_MS = 15 * 60 * 1000;

/**
 * Protected admin dashboard wrapper (/admin, /admin/signups, /admin/contacts)
 * with Supabase Auth gating and 15-minute idle auto-logout.
 */
export function AdminDashboardPage({ section = 'signups' }) {
  const navigate = useNavigate();
  const [adminUser, setAdminUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [sessionTimedOut, setSessionTimedOut] = useState(false);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const user = data?.session?.user ?? null;
      setAdminUser(isAdminUser(user) ? user : null);
      setAuthChecked(true);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user ?? null;
      setAdminUser(isAdminUser(user) ? user : null);
      setAuthChecked(true);
    });

    return () => {
      mounted = false;
      sub?.subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!adminUser) return undefined;

    let timerId = 0;
    const resetTimer = () => {
      window.clearTimeout(timerId);
      timerId = window.setTimeout(async () => {
        await supabase.auth.signOut();
        setAdminUser(null);
        setSessionTimedOut(true);
      }, IDLE_TIMEOUT_MS);
    };

    const events = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((ev) => window.addEventListener(ev, resetTimer, { passive: true }));
    resetTimer();

    return () => {
      window.clearTimeout(timerId);
      events.forEach((ev) => window.removeEventListener(ev, resetTimer));
    };
  }, [adminUser]);

  const goHome = () => navigate('/');

  const navigateAdmin = (nextSection) => {
    navigate(nextSection === 'contacts' ? '/admin/contacts' : '/admin/signups');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setAdminUser(null);
    setSessionTimedOut(false);
  };

  if (!authChecked) {
    return (
      <div className="adminPage">
        <main className="adminAuthMain">
          <div className="adminCard">
            <div className="adminEmpty" style={{ border: 'none', padding: '24px 0' }}>
              <h3>Checking admin session...</h3>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!adminUser) {
    return (
      <AdminLoginPage
        onBack={goHome}
        initialNotice={
          sessionTimedOut
            ? 'Session timed out after 15 minutes of inactivity. Please sign in again.'
            : null
        }
        onLoginSuccess={(user) => {
          setSessionTimedOut(false);
          setAdminUser(user);
        }}
      />
    );
  }

  return section === 'contacts' ? (
    <AdminContactsPage
      onNavigateAdmin={navigateAdmin}
      onLogout={handleLogout}
      onBack={goHome}
    />
  ) : (
    <AdminSignupsPage
      onNavigateAdmin={navigateAdmin}
      onLogout={handleLogout}
      onBack={goHome}
    />
  );
}
