import React, { useState } from 'react';

const connectedProviders = [
  { kind: 'openai', name: 'OpenAI', desc: 'GPT-4o, custom GPTs', agents: 3, tokens: '1.2M', status: 'connected' },
  { kind: 'anthropic', name: 'Anthropic Claude', desc: 'Opus, Sonnet, Haiku', agents: 4, tokens: '680k', status: 'connected' },
  { kind: 'google', name: 'Google Gemini', desc: 'Gemini 2.5 Pro', agents: 2, tokens: '340k', status: 'connected' },
  { kind: 'perplexity', name: 'Perplexity', desc: 'Pro search, research', agents: 1, tokens: '120k', status: 'connected' },
  { kind: 'grok', name: 'xAI Grok', desc: 'Grok-2, realtime data', agents: 1, tokens: '80k', status: 'connected' },
  { kind: 'mistral', name: 'Mistral', desc: 'Large, Codestral', agents: 1, tokens: '0', status: 'error' },
];

const availableProviders = [
  { kind: 'deepseek', name: 'DeepSeek', desc: 'V3, R1 reasoning' },
  { kind: 'cohere', name: 'Cohere', desc: 'Command R+, rerank' },
  { kind: 'llama', name: 'Llama (Meta)', desc: 'Via Groq, Together' },
  { kind: 'custom', name: 'Custom endpoint', desc: 'Ollama, OpenRouter' },
];

export default function IntegrationsPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="page-content page-integrations">
      {/* Header */}
      <div className="page-head with-action">
        <div>
          <h1 className="page-title">Integrations</h1>
          <p className="page-sub">
            Connect your AI accounts. Each one becomes an agent you can @mention in any conversation.
          </p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary">
          + Connect new
        </button>
      </div>

      {/* Stats */}
      <div className="stat-row three">
        {[
          { label: 'Connected', value: '6', sub: 'All healthy', color: 'var(--teal-t)' },
          { label: 'Active agents', value: '12', sub: 'across 3 groups' },
          { label: 'This month', value: '$47', sub: '2.4M tokens' },
        ].map((stat, i) => (
          <div key={i} className="stat-card">
            <div className="stat-lbl">{stat.label}</div>
            <div className="stat-val">{stat.value}</div>
            <div className="stat-sub" style={{ color: stat.color || 'var(--t2)' }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* BYOK Banner */}
      <div className="byok-banner">
        <div className="byok-ico">🔑</div>
        <div className="byok-text">
          <strong>Bring your own keys.</strong> Keys stay encrypted in your workspace. Usage billed directly by each provider — AgentChat charges a flat $12/mo.
        </div>
      </div>

      {/* Filter */}
      <div className="filter-row">
        <div className="filter-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input type="text" placeholder="Search providers" />
        </div>
        <button className="chip active">All</button>
        <button className="chip">Connected</button>
        <button className="chip">Available</button>
      </div>

      {/* Connected section */}
      <div className="section-header">Connected · 6</div>
      <div className="grid integration-grid">
        {connectedProviders.map((provider, i) => (
          <div 
            key={i}
            className={`int-card ${provider.status}`}
          >
            <div className="int-header">
              <div className={`av av-${provider.kind === 'openai' ? 'p' : provider.kind === 'anthropic' ? 'c' : provider.kind === 'google' ? 'g' : provider.kind === 'perplexity' ? 's' : provider.kind === 'grok' ? 'r' : 'p'}`}>
                {provider.kind === 'openai' ? 'OP' : provider.kind === 'anthropic' ? 'AN' : provider.kind === 'google' ? 'GO' : provider.kind === 'perplexity' ? 'PE' : provider.kind === 'grok' ? 'GR' : 'MI'}
              </div>
              <div className="int-meta">
                <div className="int-name">{provider.name}</div>
                <div className="int-desc">{provider.desc}</div>
              </div>
            </div>
            
            <span className={`int-status ${provider.status}`}>
              {provider.status === 'connected' ? '●' : '⚠'} {provider.status === 'connected' ? 'Connected' : 'Key expired'}
            </span>

            <div className="int-footer">
              <span>{provider.agents} agent{provider.agents > 1 ? 's' : ''} · {provider.tokens} tokens</span>
              <button className="int-action">
                {provider.status === 'error' ? 'Reconnect' : 'Manage'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Available section */}
      <div className="section-header">Available</div>
      <div className="grid integration-grid">
        {availableProviders.map((provider, i) => (
          <div key={i} className="int-card">
            <div className="int-header">
              <div className={`av av-${provider.kind === 'deepseek' ? 's' : provider.kind === 'cohere' ? 'c' : provider.kind === 'llama' ? 'p' : 'p'}`}>
                {provider.kind === 'deepseek' ? 'DS' : provider.kind === 'cohere' ? 'CO' : provider.kind === 'llama' ? 'LL' : 'CU'}
              </div>
              <div className="int-meta">
                <div className="int-name">{provider.name}</div>
                <div className="int-desc">{provider.desc}</div>
              </div>
            </div>
            
            <span className="int-status available">Available</span>

            <button onClick={() => setShowModal(true)} className={`btn ${i === 0 ? 'btn-primary' : 'btn-secondary'} w-full mt-3`}>
              {i === 3 ? 'Add endpoint' : 'Connect'}
            </button>
          </div>
        ))}
      </div>

      {/* Connect Modal */}
      {showModal && (
        <>
          <div className="modal-overlay" onClick={() => setShowModal(false)} />
          <div className="modal">
            <div className="modal-head">
              <div className="av av-p">OP</div>
              <div className="modal-title-wrap">
                <div className="modal-title">Connect OpenAI</div>
                <div className="modal-sub">Add your API key to enable GPT-4o</div>
              </div>
              <button onClick={() => setShowModal(false)} className="ico-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">API Key</label>
                <input type="password" placeholder="sk-..." className="form-input" />
                <p className="form-hint">Your key is encrypted and never leaves your workspace.</p>
              </div>

              <div className="form-group">
                <label className="form-label">Label (optional)</label>
                <input type="text" placeholder="e.g. Production key" className="form-input" />
              </div>

              <div className="perm-box">
                <div className="perm-title">Key permissions</div>
                <div className="perm-list">
                  {['gpt-4o', 'gpt-4o-mini', 'dall-e-3'].map((model, i) => (
                    <label key={i} className="perm-item">
                      <span className="perm-check">✓</span>
                      {model}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-foot">
              <span className="modal-foot-hint">Key stays encrypted in your workspace</span>
              <div className="modal-actions">
                <button onClick={() => setShowModal(false)} className="btn btn-secondary">Cancel</button>
                <button onClick={() => setShowModal(false)} className="btn btn-primary">Connect</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
