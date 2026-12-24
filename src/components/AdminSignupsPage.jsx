import { AdminRecordsView } from './AdminRecordsView';

const SIGNUP_COLUMNS = [
  { key: 'full_name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'created_at', label: 'Signed up', isTime: true },
];

/**
 * Dedicated admin page for viewing signed-up users (/admin/signups).
 */
export function AdminSignupsPage({ onNavigateAdmin, onLogout, onBack }) {
  return (
    <AdminRecordsView
      activeSection="signups"
      title="Signed up users"
      subtitle="Live list of accounts created via BuildProPilot."
      tableName="signups"
      columns={SIGNUP_COLUMNS}
      searchPlaceholder="Search by name, email, or role..."
      emptyMessage="New accounts from /signup will appear here."
      onNavigateAdmin={onNavigateAdmin}
      onLogout={onLogout}
      onBack={onBack}
    />
  );
}
