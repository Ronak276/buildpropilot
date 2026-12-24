import { Icon } from './Icon';

const ROWS = [
  [
    'Zoning & ADU rules',
    'City office & hours of searching',
    'Instant feasibility report',
  ],
  [
    'Inspection PDFs',
    'Read 40+ pages manually',
    'Risks & missing invoices flagged',
  ],
  [
    'Contractor quotes',
    'Line-by-line Excel check',
    'Hidden exclusions highlighted',
  ],
  [
    'Daily updates',
    'Chasing calls & WhatsApp',
    '7:00 AM daily briefing',
  ],
  [
    'Permit & draw tracking',
    'Static folders & reminders',
    'Live milestone & draw schedule',
  ],
  [
    'Client property summaries',
    'Copy-paste into emails',
    '1-click PDF property report',
  ],
];

export function ComparisonSection() {
  return (
    <section id="whyPilot" className="extra">
      <small>03 / Why BuildProPilot</small>
      <h2>Manual process vs. BuildProPilot.</h2>
      <p>
        See how BuildProPilot compares to managing property research and
        renovations with spreadsheets and scattered PDFs.
      </p>

      <div className="compareTableWrap vsWrap">
        <table className="compareTable vsTable">
          <thead>
            <tr>
              <th>Workflow</th>
              <th>Manual / Spreadsheets</th>
              <th className="colFeatured">BuildProPilot</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([task, manual, pilot]) => (
              <tr key={task}>
                <td>{task}</td>
                <td className="vsManual">{manual}</td>
                <td className="colFeatured">
                  <div className="vsPilot">
                    <span className="cmpCheck" aria-hidden="true">
                      <Icon name="Check" />
                    </span>
                    <span>{pilot}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
