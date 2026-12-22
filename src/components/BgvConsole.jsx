// Redrawn sample of the BGV Billing Validation console.
// Layout follows the real interface; all names and numbers are fake sample data.

const kpis = [
  { label: 'Total records', value: '4,820', tone: 'ink' },
  { label: 'Batches', value: '16', tone: 'blue' },
  { label: 'Awaiting BGV', value: '594', tone: 'blue' },
  { label: 'Approved', value: '4,196', tone: 'green' },
  { label: 'On hold', value: '30', tone: 'orange' },
]

const agencies = [
  { name: 'Agency A', value: 1210, max: 1740 },
  { name: 'Agency B', value: 1740, max: 1740 },
  { name: 'Agency C', value: 1590, max: 1740 },
  { name: 'Agency D', value: 190, max: 1740 },
  { name: 'Agency E', value: 90, max: 1740 },
]

const botStatus = [
  { name: 'Matched', value: 2440, max: 2440, tone: 'slate' },
  { name: 'Match', value: 1515, max: 2440, tone: 'green' },
  { name: 'Mismatch', value: 612, max: 2440, tone: 'red' },
  { name: 'Approved (SPOC)', value: 148, max: 2440, tone: 'slate' },
  { name: 'Report not found', value: 95, max: 2440, tone: 'slate' },
  { name: 'Unknown', value: 10, max: 2440, tone: 'slate' },
]

const remarks = [
  { name: 'Approved', value: 4196, max: 4196, tone: 'green' },
  { name: 'Awaiting for approval', value: 594, max: 4196, tone: 'blue' },
  { name: 'Hold', value: 30, max: 4196, tone: 'orange' },
]

const tabs = [
  'Dashboard',
  'Annexure vs Report',
  'Annexure vs Invoice',
  'Candidate Data Tracker',
  'Cost Structure',
  'Manage Team',
  'Audit Log',
]

function Panel({ title, rows }) {
  return (
    <div className="bgvc-panel">
      <p className="bgvc-panel-title">{title}</p>
      {rows.map((r) => (
        <div key={r.name} className="bgvc-row">
          <span className="bgvc-row-name">{r.name}</span>
          <span className="bgvc-track">
            <span
              className={`bgvc-fill bgvc-fill-${r.tone || 'blue'}`}
              style={{ width: `${Math.max(3, Math.round((r.value / r.max) * 100))}%` }}
            />
          </span>
          <span className="bgvc-row-num">{r.value.toLocaleString('en-US')}</span>
        </div>
      ))}
    </div>
  )
}

export default function BgvConsole({ variant = 'full' }) {
  const compact = variant === 'compact'
  return (
    <div className={`bgvc ${compact ? 'bgvc-compact' : ''}`} aria-hidden="true">
      {!compact && (
        <>
          <div className="bgvc-bar">
            <span className="bgvc-brand">HR Automation</span>
            <span className="bgvc-nav">
              <span>Home</span>
              <span className="is-on">Department</span>
              <span>Manage Team</span>
              <span>Log</span>
              <span>Sign out</span>
            </span>
          </div>
          <div className="bgvc-head">
            <div className="bgvc-head-left">
              <span className="bgvc-logo">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M4 12h16M12 4v16" />
                </svg>
              </span>
              <div>
                <p className="bgvc-title">BGV Bill Validation</p>
                <p className="bgvc-sub">Automation console</p>
              </div>
            </div>
            <div className="bgvc-head-right">
              <div className="bgvc-user">
                <p className="bgvc-user-name">HRSSCC</p>
                <p className="bgvc-user-mail">demo.user@sample.com · admin</p>
              </div>
              <span className="bgvc-back">← Back to Department</span>
            </div>
          </div>
          <div className="bgvc-tabs">
            {tabs.map((t, i) => (
              <span key={t} className={i === 0 ? 'is-on' : ''}>
                {t}
              </span>
            ))}
          </div>
        </>
      )}

      <div className="bgvc-body">
        <div className="bgvc-title-row">
          <div>
            <p className="bgvc-h">{compact ? 'BGV billing overview' : 'Dashboard'}</p>
            <p className="bgvc-hsub">
              {compact
                ? 'Sample snapshot for discrepancy review across all agencies.'
                : 'Welcome back, Reviewer. Live snapshot across all agencies.'}
            </p>
          </div>
          <span className="bgvc-sample">Sample data</span>
        </div>

        <div className="bgvc-kpis">
          {kpis.map((k) => (
            <div key={k.label} className="bgvc-kpi">
              <p className="bgvc-kpi-label">{k.label}</p>
              <p className={`bgvc-kpi-value is-${k.tone}`}>{k.value}</p>
            </div>
          ))}
        </div>

        <div className={`bgvc-panels ${compact ? 'is-two' : ''}`}>
          <Panel title="Records by agency" rows={agencies} />
          <Panel title="Bot validation status" rows={botStatus} />
          {!compact && <Panel title="BGV SPOC remarks" rows={remarks} />}
        </div>
      </div>
    </div>
  )
}
