import React, { useState } from 'react';

const sections = [
  { id: 'general', label: 'General', icon: 'settings' },
  { id: 'account', label: 'Account', icon: 'user' },
  { id: 'privacy', label: 'Privacy', icon: 'shield' },
  { id: 'billing', label: 'Billing', icon: 'card' },
  { id: 'usage', label: 'Usage', icon: 'chart' },
  { id: 'capabilities', label: 'Capabilities', icon: 'zap' },
  { id: 'connectors', label: 'Connectors', icon: 'link' },
];

const IconSvg = ({ name }) => {
  const icons = {
    settings: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>,
    user: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>,
    shield: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>,
    card: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>,
    chart: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>,
    zap: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/>,
    link: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>,
  };
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      {icons[name]}
    </svg>
  );
};

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('general');
  const [theme, setTheme] = useState('Light');
  const [accentColor, setAccentColor] = useState('#3A329E');

  const colors = [
    { hex: '#3A329E', name: 'indigo' },
    { hex: '#0A5741', name: 'emerald' },
    { hex: '#7A2E14', name: 'coral' },
    { hex: '#114680', name: 'blue' },
    { hex: '#6B4206', name: 'amber' },
  ];

  return (
    <div className="page-content page-settings">
      {/* Sub-nav */}
      <div className="settings-nav">
        <div className="settings-nav-title">Settings</div>
        <div className="settings-nav-list">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`settings-nav-item ${activeSection === section.id ? 'active' : ''}`}
            >
              <span className="settings-nav-icon">
                <IconSvg name={section.icon} />
              </span>
              {section.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content pane */}
      <div className="settings-content">
        {activeSection === 'general' && (
          <>
            <div className="settings-section-head">
              <h2>General</h2>
              <p>Workspace appearance and default interaction preferences.</p>
            </div>

            {/* Appearance card */}
            <div className="settings-card">
              <div className="settings-card-title">Appearance</div>
              
              {/* Theme */}
              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Theme</div>
                  <div className="settings-row-desc">Interface adapts to this theme.</div>
                </div>
                <div className="segmented-control">
                  {['Light', 'Dark', 'System'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      className={`segment ${theme === t ? 'active' : ''}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Accent color */}
              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Accent colour</div>
                  <div className="settings-row-desc">Applied to buttons, active states, and mentions.</div>
                </div>
                <div className="color-picker">
                  {colors.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setAccentColor(c.hex)}
                      className={`color-swatch ${accentColor === c.hex ? 'active' : ''}`}
                      style={{ background: c.hex }}
                    >
                      {accentColor === c.hex && <span>✓</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Language */}
              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Language</div>
                  <div className="settings-row-desc">Interface language. Conversations remain multilingual.</div>
                </div>
                <select className="settings-select">
                  <option>English (US)</option>
                  <option>English (UK)</option>
                  <option>Hindi</option>
                </select>
              </div>
            </div>

            {/* Personal preferences card */}
            <div className="settings-card">
              <div className="settings-card-title">Personal preferences</div>
              <p className="settings-card-desc">
                Tell agents about yourself so every agent responds in context. Applied to every conversation.
              </p>
              <textarea 
                className="settings-textarea"
                placeholder="Example: I'm a Growth Lead at a B2B SaaS company. I prefer direct responses without hedging..."
                defaultValue="I'm a Growth Lead at Acme SaaS. Prefer direct answers — skip the caveats. Use Oxford commas. Flag when my approach has flaws instead of validating."
              />
            </div>

            {/* Response behaviour card */}
            <div className="settings-card">
              <div className="settings-card-title">Response behaviour</div>
              
              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Default response length</div>
                  <div className="settings-row-desc">Starting point — agents adapt based on question complexity.</div>
                </div>
                <div className="segmented-control">
                  {['Concise', 'Balanced', 'Detailed'].map((t) => (
                    <button key={t} className={`segment ${t === 'Balanced' ? 'active' : ''}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Show agent thinking</div>
                  <div className="settings-row-desc">Inline reasoning traces before final responses.</div>
                </div>
                <ToggleSwitch checked={true} />
              </div>

              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Keyboard shortcut to send</div>
                  <div className="settings-row-desc">How Enter and Shift+Enter behave.</div>
                </div>
                <select className="settings-select wide">
                  <option>Enter to send, Shift+Enter for new line</option>
                  <option>Cmd+Enter to send, Enter for new line</option>
                </select>
              </div>
            </div>
          </>
        )}

        {activeSection === 'account' && (
          <>
            <div className="settings-section-head">
              <h2>Account</h2>
              <p>Manage your profile, workspace identity, and session security.</p>
            </div>

            {/* Profile card */}
            <div className="settings-card">
              <div className="settings-card-title">Profile</div>
              
              <div className="profile-header">
                <div className="av av-lg av-you">PS</div>
                <div className="profile-info">
                  <div className="profile-name">Priya Sharma</div>
                  <div className="profile-email">priya@acme.com</div>
                  <div className="profile-actions">
                    <button className="btn btn-secondary">Upload photo</button>
                    <button className="btn btn-ghost">Remove</button>
                  </div>
                </div>
              </div>

              <div className="settings-form">
                <div className="settings-form-row">
                  <label>Full name</label>
                  <input type="text" defaultValue="Priya Sharma" className="form-input" />
                </div>
                <div className="settings-form-row">
                  <label>
                    Display name
                    <span className="field-hint">Shown to agents when they address you.</span>
                  </label>
                  <input type="text" defaultValue="Priya" className="form-input" />
                </div>
                <div className="settings-form-row">
                  <label>Time zone</label>
                  <select className="settings-select">
                    <option>IST (Delhi, Kolkata) UTC+5:30</option>
                    <option>PST (Los Angeles) UTC−8</option>
                    <option>EST (New York) UTC−5</option>
                  </select>
                </div>
              </div>
            </div>
          </>
        )}

        {activeSection === 'privacy' && (
          <>
            <div className="settings-section-head">
              <h2>Privacy</h2>
              <p>Control how your data is stored, used, and shared.</p>
            </div>

            {/* Data retention */}
            <div className="settings-card">
              <div className="settings-card-title">Data retention</div>
              
              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Conversation history</div>
                  <div className="settings-row-desc">How long to keep chat logs and agent interactions.</div>
                </div>
                <select className="settings-select">
                  <option>Keep forever</option>
                  <option>1 year</option>
                  <option>90 days</option>
                  <option>30 days</option>
                </select>
              </div>

              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Auto-delete completed tasks</div>
                  <div className="settings-row-desc">Remove task data after marked done.</div>
                </div>
                <ToggleSwitch checked={false} />
              </div>
            </div>

            {/* Memory & training */}
            <div className="settings-card">
              <div className="settings-card-title">Memory & training</div>
              
              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Allow memory</div>
                  <div className="settings-row-desc">Agents remember facts about you across conversations.</div>
                </div>
                <ToggleSwitch checked={true} />
              </div>

              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Improve models</div>
                  <div className="settings-row-desc">Anonymized snippets may help train models. Never includes PII.</div>
                </div>
                <ToggleSwitch checked={false} />
              </div>
            </div>

            {/* Export & delete */}
            <div className="settings-card">
              <div className="settings-card-title">Export & delete</div>
              <p className="settings-card-desc">
                Download all your data or permanently delete your workspace.
              </p>
              <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                <button className="btn btn-secondary">Export all data</button>
                <button className="btn btn-ghost" style={{ color: 'var(--red-t)' }}>Delete workspace</button>
              </div>
            </div>
          </>
        )}

        {activeSection === 'billing' && (
          <>
            <div className="settings-section-head">
              <h2>Billing</h2>
              <p>Manage your plan, payment methods, and invoices.</p>
            </div>

            {/* Current plan */}
            <div className="settings-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div>
                  <div className="settings-card-title" style={{ marginBottom: '4px' }}>Pro plan</div>
                  <div style={{ fontSize: '13px', color: 'var(--t2)' }}>$12/month · Renews May 15, 2024</div>
                </div>
                <span style={{ background: 'var(--teal-bg)', color: 'var(--teal-t)', padding: '4px 12px', borderRadius: '999px', fontSize: '12px', fontWeight: 500 }}>Active</span>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className="btn btn-secondary">Change plan</button>
                <button className="btn btn-ghost">View invoices</button>
              </div>
            </div>

            {/* Payment method */}
            <div className="settings-card">
              <div className="settings-card-title">Payment method</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0' }}>
                <div style={{ width: '40px', height: '26px', background: 'var(--t1)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '10px', fontWeight: 600 }}>VISA</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: 500 }}>•••• 4242</div>
                  <div style={{ fontSize: '12px', color: 'var(--t3)' }}>Expires 12/25</div>
                </div>
                <button className="btn btn-ghost" style={{ fontSize: '12px' }}>Update</button>
              </div>
            </div>

            {/* Usage this month */}
            <div className="settings-card">
              <div className="settings-card-title">Usage this month</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '12px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--t3)', marginBottom: '4px' }}>Base fee</div>
                  <div style={{ fontSize: '18px', fontWeight: 600 }}>$12.00</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--t3)', marginBottom: '4px' }}>Provider tokens</div>
                  <div style={{ fontSize: '18px', fontWeight: 600 }}>$35.20</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--t3)', marginBottom: '4px' }}>Total</div>
                  <div style={{ fontSize: '18px', fontWeight: 600 }}>$47.20</div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeSection === 'usage' && (
          <>
            <div className="settings-section-head">
              <h2>Usage</h2>
              <p>Track your consumption across agents and providers.</p>
            </div>

            {/* This month summary */}
            <div className="settings-card">
              <div className="settings-card-title">This month</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginTop: '12px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--t3)', marginBottom: '4px' }}>Total tokens</div>
                  <div style={{ fontSize: '20px', fontWeight: 700 }}>2.4M</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--t3)', marginBottom: '4px' }}>Conversations</div>
                  <div style={{ fontSize: '20px', fontWeight: 700 }}>156</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--t3)', marginBottom: '4px' }}>Tasks created</div>
                  <div style={{ fontSize: '20px', fontWeight: 700 }}>42</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--t3)', marginBottom: '4px' }}>Active agents</div>
                  <div style={{ fontSize: '20px', fontWeight: 700 }}>12</div>
                </div>
              </div>
            </div>

            {/* Provider breakdown */}
            <div className="settings-card">
              <div className="settings-card-title">Provider breakdown</div>
              
              {[
                { name: 'OpenAI', tokens: '1.2M', cost: '$18.40', pct: 50 },
                { name: 'Anthropic', tokens: '680k', cost: '$12.80', pct: 28 },
                { name: 'Google', tokens: '340k', cost: '$3.20', pct: 14 },
                { name: 'Perplexity', tokens: '120k', cost: '$0.80', pct: 5 },
                { name: 'xAI', tokens: '80k', cost: '$0.00', pct: 3 },
              ].map((p, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: i < 4 ? '0.5px solid var(--border)' : 'none' }}>
                  <div style={{ width: '120px', fontSize: '13px', fontWeight: 500 }}>{p.name}</div>
                  <div style={{ flex: 1, height: '6px', background: 'var(--bg3)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${p.pct}%`, height: '100%', background: 'var(--accent)', borderRadius: '3px' }} />
                  </div>
                  <div style={{ width: '80px', textAlign: 'right', fontSize: '13px', color: 'var(--t2)' }}>{p.tokens}</div>
                  <div style={{ width: '60px', textAlign: 'right', fontSize: '13px', fontWeight: 600 }}>{p.cost}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeSection === 'capabilities' && (
          <>
            <div className="settings-section-head">
              <h2>Capabilities</h2>
              <p>Enable advanced features and beta tools.</p>
            </div>

            {/* Beta features */}
            <div className="settings-card">
              <div className="settings-card-title">Beta features</div>
              
              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Agent relay</div>
                  <div className="settings-row-desc">Agents can hand off tasks to other agents automatically.</div>
                </div>
                <ToggleSwitch checked={true} />
              </div>

              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Multi-provider reasoning</div>
                  <div className="settings-row-desc">Combine multiple AI models for complex tasks.</div>
                </div>
                <ToggleSwitch checked={false} />
              </div>

              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Vision & image analysis</div>
                  <div className="settings-row-desc">Upload images for agents to analyze and describe.</div>
                </div>
                <ToggleSwitch checked={true} />
              </div>
            </div>

            {/* Integrations */}
            <div className="settings-card">
              <div className="settings-card-title">Advanced integrations</div>
              
              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">Custom webhooks</div>
                  <div className="settings-row-desc">Send events to your own endpoints.</div>
                </div>
                <ToggleSwitch checked={false} />
              </div>

              <div className="settings-row">
                <div className="settings-row-label">
                  <div className="settings-row-title">API access</div>
                  <div className="settings-row-desc">Generate API keys for external access.</div>
                </div>
                <ToggleSwitch checked={false} />
              </div>
            </div>
          </>
        )}

        {activeSection === 'connectors' && (
          <>
            <div className="settings-section-head">
              <h2>Connectors</h2>
              <p>Manage AI providers and workspace integrations.</p>
            </div>

            {/* BYOK Banner */}
            <div className="byok-banner" style={{ marginBottom: '24px' }}>
              <div className="byok-ico">🔑</div>
              <div className="byok-text">
                <strong>Bring your own keys.</strong> All provider credentials are encrypted at rest. Each provider bills you directly.
              </div>
            </div>

            {/* AI Providers */}
            <div className="settings-card">
              <div className="settings-card-title">AI providers · 4 connected</div>
              
              {[
                { initials: 'OAI', name: 'OpenAI', desc: 'GPT-4o, GPT-4 Turbo, custom GPTs · connected Mar 14', status: 'connected', color: 'p' },
                { initials: 'CL', name: 'Anthropic Claude', desc: 'Opus, Sonnet, Haiku · connected Mar 14', status: 'connected', color: 'c' },
                { initials: 'GM', name: 'Google Gemini', desc: 'Gemini 2.5 Pro · connected Mar 20', status: 'connected', color: 'g' },
                { initials: 'MI', name: 'Mistral', desc: 'Large, Codestral · key expired Apr 10', status: 'error', color: 'p' },
              ].map((provider, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 0', borderBottom: i < 3 ? '0.5px solid var(--border)' : 'none' }}>
                  <div className={`av av-${provider.color}`} style={{ width: '40px', height: '40px' }}>{provider.initials}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', fontWeight: 600 }}>{provider.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--t3)' }}>{provider.desc}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '12px', color: provider.status === 'connected' ? 'var(--teal-t)' : 'var(--red-t)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {provider.status === 'connected' ? '●' : '⚠'} {provider.status === 'connected' ? 'Connected' : 'Error'}
                    </span>
                    <button className="btn btn-secondary" style={{ fontSize: '12px', padding: '6px 12px' }}>
                      {provider.status === 'connected' ? 'Configure' : 'Reconnect'}
                    </button>
                    <button className="btn btn-ghost" style={{ fontSize: '12px', padding: '6px 12px' }}>Disconnect</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Productivity & Knowledge */}
            <div className="settings-card">
              <div className="settings-card-title">Productivity & knowledge · 3 connected</div>
              
              {[
                { initials: 'GD', name: 'Google Drive', desc: '24 files indexed · read-only access', status: 'connected', color: 'g' },
                { initials: 'NT', name: 'Notion', desc: 'Marketing workspace · read and write', status: 'connected', color: 'c' },
                { initials: 'SL', name: 'Slack', desc: '#growth-team, #ops · post-only', status: 'connected', color: 'p' },
              ].map((integration, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 0', borderBottom: i < 2 ? '0.5px solid var(--border)' : 'none' }}>
                  <div className={`av av-${integration.color}`} style={{ width: '40px', height: '40px' }}>{integration.initials}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', fontWeight: 600 }}>{integration.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--t3)' }}>{integration.desc}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--teal-t)', display: 'flex', alignItems: 'center', gap: '4px' }}>● Connected</span>
                    <button className="btn btn-secondary" style={{ fontSize: '12px', padding: '6px 12px' }}>Permissions</button>
                    <button className="btn btn-ghost" style={{ fontSize: '12px', padding: '6px 12px' }}>Disconnect</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Available to connect */}
            <div className="settings-card">
              <div className="settings-card-title">Available to connect</div>
              
              {[
                { initials: 'GH', name: 'GitHub', desc: 'Repos, issues, PRs', color: 't' },
                { initials: 'GC', name: 'Google Calendar', desc: 'Events, invites', color: 'g' },
                { initials: 'GM', name: 'Gmail', desc: 'Read & draft', color: 'r' },
                { initials: 'LN', name: 'Linear', desc: 'Issues, projects', color: 's' },
                { initials: 'AS', name: 'Asana', desc: 'Tasks, projects', color: 'p' },
                { initials: 'FG', name: 'Figma', desc: 'Design files', color: 'c' },
              ].map((available, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 0', borderBottom: i < 5 ? '0.5px solid var(--border)' : 'none' }}>
                  <div className={`av av-${available.color}`} style={{ width: '40px', height: '40px' }}>{available.initials}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', fontWeight: 600 }}>{available.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--t3)' }}>{available.desc}</div>
                  </div>
                  <button className="btn btn-primary" style={{ fontSize: '12px', padding: '6px 12px' }}>Connect</button>
                </div>
              ))}
            </div>

            {/* Custom MCP servers */}
            <div className="settings-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div className="settings-card-title" style={{ margin: 0 }}>Custom MCP servers</div>
                <button className="btn btn-secondary" style={{ fontSize: '12px', padding: '6px 12px' }}>+ Add MCP server</button>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--t3)', margin: 0 }}>
                Connect any tool that speaks Model Context Protocol. <a href="#" style={{ color: 'var(--accent)' }}>Learn about MCP</a>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ToggleSwitch({ checked: initialChecked }) {
  const [checked, setChecked] = React.useState(initialChecked);
  
  return (
    <button 
      onClick={() => setChecked(!checked)}
      className={`toggle-switch ${checked ? 'active' : ''}`}
    >
      <span className="toggle-knob" />
    </button>
  );
}
