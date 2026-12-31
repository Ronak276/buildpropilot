import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

/**
 * Shared admin dashboard view for listing Supabase records with search, refresh, and navigation.
 */
export function AdminRecordsView({
  activeSection,
  title,
  subtitle,
  tableName,
  columns,
  searchPlaceholder,
  emptyMessage,
  onNavigateAdmin,
  onLogout,
  onBack,
}) {
  const [rows, setRows] = useState([]);
  const [otherCount, setOtherCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const otherTable = tableName === 'signups' ? 'contacts' : 'signups';

  const fetchRecords = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const selectCols = columns.map((c) => c.key).join(', ');
      const [mainRes, countRes] = await Promise.all([
        supabase
          .from(tableName)
          .select(`id, ${selectCols}`)
          .order('created_at', { ascending: false }),
        supabase.from(otherTable).select('id', { count: 'exact', head: true }),
      ]);

      if (mainRes.error) {
        setErrorMsg(mainRes.error.message);
      } else {
        setRows(mainRes.data ?? []);
      }

      if (!countRes.error && typeof countRes.count === 'number') {
        setOtherCount(countRes.count);
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to load records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = `${title} | BuildProPilot Admin`;
    fetchRecords();
  }, [tableName, title]);

  const q = searchQuery.trim().toLowerCase();
  const filteredRows = rows.filter((row) => {
    if (!q) return true;
    return columns.some((col) =>
      String(row[col.key] || '')
        .toLowerCase()
        .includes(q)
    );
  });

  const signupsCount = activeSection === 'signups' ? rows.length : otherCount;
  const contactsCount = activeSection === 'contacts' ? rows.length : otherCount;
  const skeletonRowCount = rows.length > 0 ? Math.min(rows.length, 5) : 2;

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
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {onLogout && (
            <button type="button" className="adminClear" onClick={onLogout}>
              Log out
            </button>
          )}
          <button type="button" className="adminBack" onClick={onBack}>
            ← Back to website
          </button>
        </div>
      </div>

      <main className="adminMain">
        <div className="adminHead">
          <div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
        </div>

        <div className="adminControls">
          <div className="adminTabs" role="navigation" aria-label="Admin sections">
            <button
              type="button"
              aria-pressed={activeSection === 'signups'}
              onClick={() => onNavigateAdmin('signups')}
            >
              Signups ({signupsCount})
            </button>
            <button
              type="button"
              aria-pressed={activeSection === 'contacts'}
              onClick={() => onNavigateAdmin('contacts')}
            >
              Contacts ({contactsCount})
            </button>
          </div>

          <div className="adminActions">
            <input
              type="search"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="button"
              className="adminClear"
              onClick={fetchRecords}
              disabled={loading}
            >
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>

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

        {loading ? (
          <div className="adminTableWrap" aria-busy="true" aria-label="Loading records">
            <table className="adminTable">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th key={col.key}>{col.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: skeletonRowCount }, (_, rowIdx) => (
                  <tr key={rowIdx}>
                    {columns.map((col, colIdx) => (
                      <td key={col.key}>
                        <span
                          className="adminSkeleton"
                          style={{
                            width: `${colIdx === 0 ? 90 : col.isTime ? 130 : 110 + ((rowIdx + colIdx) % 3) * 20}px`,
                          }}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : filteredRows.length === 0 ? (
          <div className="adminEmpty">
            <h3>No records found</h3>
            <p>{q ? 'Try a different search term.' : emptyMessage}</p>
          </div>
        ) : (
          <div className="adminTableWrap">
            <table className="adminTable">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th key={col.key}>{col.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row) => (
                  <tr key={row.id}>
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={col.isTime ? 'adminTime' : undefined}
                      >
                        {col.isTime
                          ? row[col.key]
                            ? new Date(row[col.key]).toLocaleString()
                            : '—'
                          : row[col.key] || '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
