import React from 'react';

const aboutYou = [
  { label: 'Role', value: 'Growth Lead at Acme SaaS', locked: true },
  { label: 'Industry', value: 'B2B SaaS', locked: false },
  { label: 'Team size', value: '12 people', locked: false },
  { label: 'Timezone', value: 'IST (GMT+5:30), Delhi', locked: false },
  { label: 'Tone', value: 'Direct, no fluff. Bullets OK.', locked: false },
];

const projects = [
  { label: 'Q3 Campaign', value: '$42k budget, launch Aug 1, LinkedIn-primary' },
  { label: 'Tokyo trip', value: 'Oct 12–20, 2 adults, foodie focus' },
];

const sources = [
  { label: 'Google Drive', value: '"Q3 Planning" folder · 24 files' },
  { label: 'Notion', value: 'Marketing workspace' },
  { label: 'Calendar', value: 'Primary + work' },
];

export default function MemoryPage() {
  return (
    <div className="page-content page-memory">
      <div className="page-head">
        <h1 className="page-title">Memory</h1>
        <p className="page-sub">
          What your agents know. Lock a fact so it can never be overwritten, edit anytime, or delete entirely.
        </p>
      </div>

      <div className="mem-grid">
        {/* Left column */}
        <div className="mem-col">
          {/* About you */}
          <div className="panel">
            <h3>About you</h3>
            <p className="panel-desc">Personal facts agents use to tailor every response.</p>
            
            {aboutYou.map((item, i) => (
              <div key={i} className={`mem-row ${item.locked ? 'locked' : ''}`}>
                <span className="mem-label">
                  {item.locked ? '🔒 ' : ''}{item.label}
                </span>
                <span className="mem-value">{item.value}</span>
                <button className="mem-btn">
                  {item.locked ? 'Unlock' : 'Edit'}
                </button>
              </div>
            ))}
          </div>

          {/* Current projects */}
          <div className="panel">
            <h3>Current projects</h3>
            <p className="panel-desc">Active work agents draw context from.</p>
            
            {projects.map((item, i) => (
              <div key={i} className="mem-row">
                <span className="mem-label">{item.label}</span>
                <span className="mem-value">{item.value}</span>
                <button className="mem-btn">Archive</button>
              </div>
            ))}
            <a className="edit-link">+ Add project</a>
          </div>

          {/* Connected sources */}
          <div className="panel">
            <h3>Connected sources</h3>
            <p className="panel-desc">External data agents can read.</p>
            
            {sources.map((item, i) => (
              <div key={i} className="mem-row">
                <span className="mem-label">{item.label}</span>
                <span className="mem-value">{item.value}</span>
                <button className="mem-btn">Manage</button>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="mem-col">
          {/* How memory works */}
          <div className="panel info-panel">
            <h3>How memory works</h3>
            <p className="panel-text">
              Everything you tell your agents gets saved here. Lock items to protect them — locked facts are never overwritten even if an agent misunderstands. All data lives encrypted in your workspace.
            </p>
          </div>

          {/* Privacy */}
          <div className="panel">
            <h3>Privacy</h3>
            
            <div className="privacy-list">
              <div className="privacy-item">🔐 Encrypted at rest (AES-256)</div>
              <div className="privacy-item">🙈 Never used for model training</div>
              <div className="privacy-item">📤 Export anytime as JSON</div>
              <div className="privacy-item">🗑 Delete items or wipe all</div>
            </div>

            <div className="panel-actions">
              <button className="btn btn-secondary">Export memory</button>
              <button className="btn btn-danger">Wipe all memory</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
