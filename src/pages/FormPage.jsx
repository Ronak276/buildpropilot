import { useNavigate } from 'react-router';
import { AdminPage } from '@/components/AdminPage';

/** Signup and contact forms (/signup, /contact, /admin). */
export function FormPage(props) {
  const navigate = useNavigate();
  return <AdminPage {...props} onBack={() => navigate('/')} />;
}
