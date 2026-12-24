import { AdminRecordsView } from './AdminRecordsView';

const CONTACT_COLUMNS = [
  { key: 'full_name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'message', label: 'Message' },
  { key: 'created_at', label: 'Submitted', isTime: true },
];

/**
 * Dedicated admin page for viewing contact form submissions (/admin/contacts).
 */
export function AdminContactsPage({ onNavigateAdmin, onLogout, onBack }) {
  return (
    <AdminRecordsView
      activeSection="contacts"
      title="Contact messages"
      subtitle="Live messages submitted via the Contact form."
      tableName="contacts"
      columns={CONTACT_COLUMNS}
      searchPlaceholder="Search by name, email, phone, or message..."
      emptyMessage="Submissions from /contact will appear here."
      onNavigateAdmin={onNavigateAdmin}
      onLogout={onLogout}
      onBack={onBack}
    />
  );
}
