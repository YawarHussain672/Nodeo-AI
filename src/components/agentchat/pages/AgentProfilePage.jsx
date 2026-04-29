import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const agentData = {
  kind: 'marketing',
  name: 'MarketingAI',
  role: 'Strategy & campaigns',
  provider: 'GPT-4o',
  status: 'connected',
  model: 'OpenAI',
  desc: 'Strategy, campaigns, and positioning. I work with FinanceBot on budgets and ResearchDesk on intel. Mention @Legal if you need compliance review.',
  stats: {
    conversations: 124,
    tasks: 34,
    tokens: '2.1M',
    avgCost: '$0.08',
  },
  traits: [
    'Direct, no fluff',
    'Uses bullets for clarity',
    'Requests context when uncertain',
    'Default mentions FinanceBot for budget questions',
  ],
  capabilities: [
    { name: 'Strategy', enabled: true },
    { name: 'Copywriting', enabled: true },
    { name: 'Positioning', enabled: true },
    { name: 'Campaign planning', enabled: true },
    { name: 'Creative briefs', enabled: false },
  ],
  memory: [
    { label: 'Brand voice', value: 'Direct, witty, technical' },
    { label: 'Q3 priority', value: 'Launch + price change' },
    { label: 'Decision maker', value: 'CMO approves final' },
  ],
  recent: [
    { text: 'Drafted 3 positioning options for Q3', time: 'Today' },
    { text: 'Updated creative direction with clearance rules', time: 'Today' },
    { text: 'Q2 campaign performance analysis', time: 'Yesterday' },
  ],
};

export default function AgentProfilePage({ openContext }) {
  const [showEditModal, setShowEditModal] = useState(false);

  return (
    <div className="page-content page-profile">
      {/* Back link */}
      <Link to="/app/agents" className="back-link">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
        </svg>
        Back to Agents
      </Link>

      {/* Header */}
      <div className="profile-header-main">
        <div className="av av-lg av-c">MA</div>
        <div className="profile-info-main">
          <h1 className="profile-title">{agentData.name}</h1>
          <p className="profile-role">{agentData.role}</p>
          <div className="profile-meta">
            <span className="status-badge connected">● {agentData.provider} · {agentData.model}</span>
            <Link to="/app/integrations" className="edit-link">Manage provider →</Link>
          </div>
        </div>
        <div className="profile-actions">
          <Link to="/app/agent-chat" className="btn btn-primary">Start chat</Link>
          <button onClick={() => setShowEditModal(true)} className="btn btn-secondary">Edit agent</button>
        </div>
      </div>

      {/* Grid */}
      <div className="profile-grid">
        {/* Left column */}
        <div className="profile-left">
          {/* Stats */}
          <div className="panel">
            <h3>Usage & performance</h3>
            <div className="profile-stats">
              {[
                { label: 'Conversations', value: agentData.stats.conversations },
                { label: 'Tasks', value: agentData.stats.tasks },
                { label: 'Tokens used', value: agentData.stats.tokens },
                { label: 'Avg cost / task', value: agentData.stats.avgCost },
              ].map((stat, i) => (
                <div key={i} className="profile-stat">
                  <div className="profile-stat-lbl">{stat.label}</div>
                  <div className="profile-stat-val">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Character & traits */}
          <div className="panel">
            <h3>Character & traits</h3>
            <p className="panel-text">{agentData.desc}</p>
            <div className="trait-list">
              {agentData.traits.map((trait, i) => (
                <span key={i} className="trait">{trait}</span>
              ))}
            </div>
          </div>

          {/* Capabilities */}
          <div className="panel">
            <h3>Capabilities</h3>
            <div className="capability-list">
              {agentData.capabilities.map((cap, i) => (
                <label key={i} className={`capability ${cap.enabled ? 'enabled' : ''}`}>
                  <span className="capability-check">{cap.enabled && '✓'}</span>
                  <span>{cap.name}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="profile-right">
          {/* Memory snapshot */}
          <div className="panel">
            <h4>Memory snapshot</h4>
            <p className="panel-desc">What {agentData.name} knows about your work context.</p>
            {agentData.memory.map((item, i) => (
              <div key={i} className="detail-row">
                <span>{item.label}</span>
                <span>{item.value}</span>
              </div>
            ))}
            <button className="btn btn-secondary w-full mt-3">Edit memory</button>
          </div>

          {/* Recent activity */}
          <div className="panel">
            <h4>Recent activity</h4>
            {agentData.recent.map((item, i) => (
              <div key={i} className="activity-item">
                <p>{item.text}</p>
                <span>{item.time}</span>
              </div>
            ))}
          </div>

          {/* Danger zone */}
          <div className="danger-zone">
            <h4>Danger zone</h4>
            <button className="btn btn-danger w-full">Archive agent</button>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <>
          <div className="modal-overlay" onClick={() => setShowEditModal(false)} />
          <div className="modal">
            <div className="modal-head">
              <div className="av av-c">MA</div>
              <div className="modal-title-wrap">
                <div className="modal-title">Edit {agentData.name}</div>
                <div className="modal-sub">Customize how this agent thinks and responds</div>
              </div>
              <button onClick={() => setShowEditModal(false)} className="ico-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Agent name</label>
                <input type="text" defaultValue={agentData.name} className="form-input" />
              </div>

              <div className="form-group">
                <label className="form-label">Role description</label>
                <input type="text" defaultValue={agentData.role} className="form-input" />
              </div>

              <div className="form-group">
                <label className="form-label">Instructions</label>
                <textarea rows={4} defaultValue={agentData.desc} className="form-input textarea" />
              </div>

              <div className="model-provider-row">
                <div className="form-label">Model provider</div>
                <div className="model-provider-info">
                  <div className="av av-c av-xs">MA</div>
                  <span>{agentData.provider}</span>
                  <button className="link-btn">Change</button>
                </div>
              </div>
            </div>

            <div className="modal-foot">
              <span className="modal-foot-hint">Changes apply immediately</span>
              <div className="modal-actions">
                <button onClick={() => setShowEditModal(false)} className="btn btn-secondary">Cancel</button>
                <button onClick={() => setShowEditModal(false)} className="btn btn-primary">Save changes</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
