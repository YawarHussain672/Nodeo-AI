import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const agentConfigs = {
  finance: {
    kind: 'finance',
    name: 'FinanceBot',
    role: 'Budget, forecasts & ROI analysis',
    provider: 'Claude Opus',
    onlineText: 'Processing · Finance Agent',
    bgColor: 'var(--teal-bg)',
    textColor: 'var(--teal-t)',
    bubbleClass: 'b-t',
    desc: 'Budget, forecasts & ROI analysis. Has read access to your Google Sheets. Ask me to model scenarios, track spend, or build projections.',
  },
  health: {
    kind: 'hr',
    name: 'HealthCoach',
    role: 'Wellness & habits',
    provider: 'Gemini 2.5 Pro',
    onlineText: 'Active now · Wellness Agent',
    bgColor: 'var(--coral-bg)',
    textColor: 'var(--coral-t)',
    bubbleClass: 'b-c',
    desc: 'Wellness, sleep, habits. Reads your Oura data and Apple Health weekly summaries. I keep it honest — no fluff, no fads.',
  },
  default: {
    kind: 'marketing',
    name: 'MarketingAI',
    role: 'Strategy & campaigns',
    provider: 'GPT-4o',
    onlineText: 'Active now · Marketing Agent',
    bgColor: 'var(--purple-bg)',
    textColor: 'var(--purple-t)',
    bubbleClass: 'b-p',
    desc: 'Strategy, campaigns, and positioning. I work with FinanceBot on budgets and ResearchDesk on intel. Mention @Legal if you need compliance review.',
  },
};

export default function AgentChatPage({ kind = 'default', openContext }) {
  const config = agentConfigs[kind] || agentConfigs.default;
  const [messages, setMessages] = useState(kind === 'finance' ? [
    { type: 'sep', text: 'Today' },
    { type: 'you', text: 'Show me how Q2 ad spend broke down across channels, and flag anything that underperformed vs target.', time: '9:45 AM' },
    { type: 'agent', text: 'Pulled from your Google Sheet. Here\'s the Q2 breakdown — two channels significantly missed target.', time: '9:46 AM', hasTable: true },
    { type: 'you', text: 'Yes, model what Q3 looks like if we kill Twitter entirely and put that $4k into email + LinkedIn.', time: '9:50 AM' },
    { type: 'agent', text: 'Modelled. Projected Q3 ROI jumps from 3.2× to <strong>4.1×</strong> — a 28% improvement on the same $42k budget. Email gets $2.5k extra, LinkedIn gets $1.5k extra.', time: '9:51 AM', hasActions: true },
  ] : kind === 'health' ? [
    { type: 'sep', text: 'Monday' },
    { type: 'agent', text: 'Morning Priya. Your sleep this week averaged <strong>6h 12m</strong> — about 45 mins below your baseline. You were in deep sleep for only 18% of that. Noticed anything different this week?', time: '8:01 AM' },
    { type: 'you', text: 'Yeah, Q3 planning crunch. Late nights. I feel it.', time: '8:14 AM' },
    { type: 'agent', text: 'That tracks. Stress + late screens is the classic combo. One small thing: try cutting screens 30 min before bed for just 3 nights and see if deep sleep improves — I\'ll check in Thursday.', time: '8:15 AM' },
    { type: 'sep', text: 'Today' },
    { type: 'agent', text: 'Thursday check-in. 2 of the 3 nights you hit the 30-min screen break. Sleep jumped to 7h 4m average and deep sleep is back to 22%. That\'s progress. How did you feel yesterday afternoon — energy levels?', time: '7:58 AM', hasCard: true },
    { type: 'you', text: 'Actually better. Less of that 3pm fog. Can we keep the momentum into next week?', time: '9:02 AM' },
    { type: 'agent', text: 'Yes. Next week let\'s add one more layer — a 10-minute walk after lunch. Research is pretty clear it cuts that afternoon cortisol spike significantly. I\'ll remind you at 1pm each day. OK to set that?', time: '9:03 AM', hasActions: true },
  ] : [
    { type: 'sep', text: 'Yesterday' },
    { type: 'you', text: 'Can you rewrite the homepage hero headline? Current one is too generic. We want to hit Series B SaaS CTOs.', time: '4:32 PM' },
    { type: 'agent', text: 'Got it — targeting CTOs, outcome-first language, technical but not jargony. Here are three directions:', time: '4:33 PM', hasHeadlines: true },
    { type: 'you', text: 'Love Option B. Can you now write the subheadline and a 3-bullet value prop for the same audience?', time: '4:38 PM' },
    { type: 'agent', text: 'Subheadline: "Acme integrates with your existing stack in one afternoon — no migrations, no rewrites, no risk."<br/><br/>Value prop:<br/>• Reduce incident response time by 60% with AI-powered alerting<br/>• One-click rollbacks that don\'t wake up the on-call team<br/>• SOC 2 Type II compliant out of the box', time: '4:39 PM', hasActions: true },
    { type: 'sep', text: 'Today' },
    { type: 'you', text: 'Now I need a LinkedIn post announcing the Q3 campaign launch. Keep it founder voice, not corporate.', time: '10:02 AM' },
    { type: 'typing' },
  ]);
  
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="main">
      {/* Topbar */}
      <div className="topbar single">
        <Link to="/app/agents" className="ico-btn back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
          </svg>
        </Link>
        
        <div className={`av av-${config.kind === 'finance' ? 't' : config.kind === 'health' ? 'r' : 'c'}`}>
          {config.kind === 'finance' ? 'FB' : config.kind === 'health' ? 'HC' : 'MA'}
        </div>
        
        <div className="tb-info">
          <div className="tb-title">{config.name}</div>
          <div className="tb-sub">
            <span className="dot-a"></span>
            {config.onlineText} · via {config.provider}
          </div>
        </div>

        <div className="tb-right">
          <button onClick={openContext} className="ico-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
            </svg>
          </button>
          <button className="ico-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Agent info banner */}
      <div className="agent-banner" style={{ background: config.bgColor }}>
        <div className={`av av-lg av-${config.kind === 'finance' ? 't' : config.kind === 'health' ? 'r' : 'c'}`}>
          {config.kind === 'finance' ? 'FB' : config.kind === 'health' ? 'HC' : 'MA'}
        </div>
        <div className="agent-banner-info">
          <div className="agent-banner-name" style={{ color: config.textColor }}>{config.name}</div>
          <div className="agent-banner-desc" style={{ color: config.textColor }}>
            {config.desc}
          </div>
        </div>
        <div className="agent-banner-action" style={{ color: config.textColor }}>
          {kind === 'health' ? 'Connect wearable →' : 'Edit access →'}
        </div>
      </div>

      {/* Chat area */}
      <div className="chat">
        {messages.map((msg, i) => {
          if (msg.type === 'sep') {
            return (
              <div key={i} className="day-sep">
                <span>{msg.text}</span>
              </div>
            );
          }
          if (msg.type === 'you') {
            return (
              <div key={i} className="msg you">
                <div className="msg-body">
                  <div className="msg-lbl">You · {msg.time}</div>
                  <div className="bubble b-you" dangerouslySetInnerHTML={{ __html: msg.text }} />
                </div>
                <div className="msg-av av-you">P</div>
              </div>
            );
          }
          if (msg.type === 'typing') {
            return (
              <div key={i} className="typing-row">
                <span style={{ color: config.textColor, fontWeight: 500 }}>{config.name}</span>
                <span>is replying</span>
                <div className="tdots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            );
          }
          return (
            <div key={i} className="msg">
              <div className={`msg-av av-${config.kind === 'finance' ? 't' : config.kind === 'health' ? 'r' : 'c'}`}>
                {config.kind === 'finance' ? 'FB' : config.kind === 'health' ? 'HC' : 'MA'}
              </div>
              <div className="msg-body">
                <div className="msg-lbl" style={{ color: config.textColor }}>
                  {config.name} · {msg.time}
                </div>
                <div className={`bubble ${config.bubbleClass}`} dangerouslySetInnerHTML={{ __html: msg.text }} />
                
                {/* Data table card for FinanceBot */}
                {msg.hasTable && (
                  <div className="data-card">
                    <div className="data-card-header" style={{ background: 'var(--bg2)', borderBottom: '0.5px solid var(--border)' }}>
                      <div className={`av av-${config.kind === 'finance' ? 't' : 'c'} av-xs`}>
                        {config.kind === 'finance' ? 'FB' : 'MA'}
                      </div>
                      <span style={{ color: config.textColor }}>Q2 Ad Spend vs Target</span>
                      <span className="data-card-badge" style={{ background: config.bgColor, color: config.textColor }}>Live from Sheets</span>
                    </div>
                    <div className="data-card-body">
                      <table className="data-table">
                        <thead>
                          <tr>
                            {['Channel', 'Budget', 'Spent', 'ROI', 'vs Target'].map((h, i) => (
                              <th key={i}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { ch: 'LinkedIn', b: '$14,000', s: '$13,800', r: '3.8×', v: '+19%', good: true },
                            { ch: 'Google', b: '$8,000', s: '$8,000', r: '2.9×', v: '-9%', good: false },
                            { ch: 'Twitter/X', b: '$4,000', s: '$3,900', r: '1.1×', v: '-66%', bad: true },
                          ].map((row, i) => (
                            <tr key={i}>
                              <td style={{ fontWeight: 500 }}>{row.ch}</td>
                              <td style={{ textAlign: 'right' }}>{row.b}</td>
                              <td style={{ textAlign: 'right' }}>{row.s}</td>
                              <td style={{ textAlign: 'right', fontWeight: 600, color: row.bad ? 'var(--red-t)' : 'var(--teal-t)' }}>{row.r}</td>
                              <td style={{ textAlign: 'right' }}>
                                <span className={`badge ${row.good ? 'badge-teal' : row.bad ? 'badge-red' : 'badge-amber'}`}>
                                  {row.v}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="data-card-alert" style={{ background: 'var(--red-bg)', color: 'var(--red-t)' }}>
                      ⚠ <strong>Twitter/X</strong> significantly underperformed. Recommend reallocating $4k to email nurture for Q3.
                    </div>
                    <div className="data-card-actions" style={{ background: 'var(--bg2)' }}>
                      {['Build Q3 model', 'Export to Sheets', 'Share'].map((btn, i) => (
                        <button key={i} className={`btn-chip ${i === 0 ? 'btn-chip-primary' : ''}`}>{btn}</button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action buttons */}
                {msg.hasActions && (
                  <div className="action-btns">
                    {kind === 'finance' ? 
                      ['Save as Q3 scenario', 'Compare 3 scenarios', 'Create task'].map((btn, i) => (
                        <button key={i} className="action-btn">{btn}</button>
                      )) :
                      ['Yes, set reminder', 'Make it 2pm instead', 'Skip for now'].map((btn, i) => (
                        <button key={i} className="action-btn">{btn}</button>
                      ))
                    }
                  </div>
                )}

                {/* Weekly summary card for HealthCoach */}
                {msg.hasCard && (
                  <div className="summary-card">
                    <div className="summary-card-header">
                      <div className="av av-r av-xs">HC</div>
                      <span>Weekly sleep summary</span>
                    </div>
                    <div className="summary-card-stats">
                      {[
                        { l: 'Avg sleep', v: '7h 4m' },
                        { l: 'Deep sleep', v: '22%', good: true },
                        { l: 'HRV avg', v: '54ms' },
                        { l: 'Readiness', v: '76', good: true },
                      ].map((stat, i) => (
                        <div key={i} className="summary-stat">
                          <div className="summary-stat-label">{stat.l}</div>
                          <div className="summary-stat-value" style={{ color: stat.good ? 'var(--teal-t)' : 'inherit' }}>{stat.v}</div>
                        </div>
                      ))}
                    </div>
                    <div className="summary-card-actions">
                      {['See full report', 'Set sleep goal'].map((btn, i) => (
                        <button key={i} className="btn-chip">{btn}</button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Headline Options for MarketingAI */}
                {msg.hasHeadlines && (
                  <div className="data-card" style={{ marginTop: '12px' }}>
                    <div className="data-card-header" style={{ background: 'var(--bg2)', borderBottom: '0.5px solid var(--border)' }}>
                      <div className="av av-p av-xs">MA</div>
                      <span>3 headline options</span>
                    </div>
                    <div className="data-card-body" style={{ padding: '16px' }}>
                      <div style={{ marginBottom: '16px' }}>
                        <div style={{ fontSize: '11px', color: 'var(--t3)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Option A · Outcome-led</div>
                        <div style={{ fontSize: '15px', fontWeight: 600 }}>"Ship faster. Break nothing. Scale with confidence."</div>
                      </div>
                      <div style={{ marginBottom: '16px', padding: '12px', background: 'var(--accent-l)', borderRadius: 'var(--r-md)', border: '1px solid var(--accent-m)' }}>
                        <div style={{ fontSize: '11px', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Option B · Recommended ★</div>
                        <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--accent-text)' }}>"The platform your engineering team actually wants to use."</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '11px', color: 'var(--t3)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Option C · Direct</div>
                        <div style={{ fontSize: '15px', fontWeight: 600 }}>"Cut your deploy time in half. Guaranteed."</div>
                      </div>
                    </div>
                    <div className="data-card-actions" style={{ background: 'var(--bg2)' }}>
                      {['Use Option B', 'A/B test all three', 'Iterate more'].map((btn, i) => (
                        <button key={i} className={`btn-chip ${i === 0 ? 'btn-chip-primary' : ''}`}>{btn}</button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action buttons for value prop */}
                {msg.hasActions && !msg.actions && (
                  <div className="action-btns" style={{ marginTop: '12px' }}>
                    {['Refine tone', 'Make shorter', 'Export to Notion'].map((btn, i) => (
                      <button key={i} className="action-btn">{btn}</button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Composer */}
      <div className="composer">
        {/* Quick commands */}
        <div className="cmd-row">
          {(kind === 'finance' 
            ? ['/ Model scenario', '/ Pull from Sheets', '/ Build forecast', '/ Export']
            : kind === 'health'
            ? ['/ Show weekly data', '/ Set goal', '/ Log manually']
            : ['/ Summarize', '/ Create task', '/ Schedule']
          ).map((cmd, i) => (
            <button key={i} onClick={() => setInputValue(cmd + ' ')} className="cmd">
              {cmd}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="input-wrap">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && setInputValue('')}
            placeholder={`Ask ${config.name}...`}
          />
          <button className="ico-btn plus-attach-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
            </svg>
          </button>
          <button onClick={() => setInputValue('')} className="send">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
