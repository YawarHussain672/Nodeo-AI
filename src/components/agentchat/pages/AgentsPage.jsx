import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const workAgents = [
  { kind: 'marketing', name: 'MarketingAI', role: 'Strategy & campaigns', provider: 'GPT-4o', desc: 'Plans campaigns, writes copy, analyses channel performance. Knows your brand voice and Q3 goals.', chats: 14, tasks: 3 },
  { kind: 'finance', name: 'FinanceBot', role: 'Budgets & forecasts', provider: 'Claude Opus', desc: 'Analyses spend, runs projections, tracks ROI. Has read access to your Google Sheets.', chats: 8, tasks: 2 },
  { kind: 'legal', name: 'LegalAdvisor', role: 'Contracts & compliance', provider: 'Claude Opus', desc: 'Reviews contracts, flags compliance issues, drafts standard legal language and notices.', chats: 5, tasks: 0 },
  { kind: 'research', name: 'ResearchDesk', role: 'Market research', provider: 'Perplexity', desc: 'Pulls real-time market data, tracks competitors, cites sources. Great for deep dives.', chats: 11, tasks: 1 },
];

const personalAgents = [
  { kind: 'hr', name: 'HealthCoach', role: 'Wellness & habits', provider: 'Gemini 2.5 Pro', desc: 'Tracks sleep, movement and mood. Nudges you with small, doable improvements.', chats: 22, tasks: 0 },
  { kind: 'design', name: 'TravelPlanner', role: 'Trips & itineraries', provider: 'GPT-4o', desc: 'Plans trips, finds flights, books stays. Knows your loyalty programmes and preferences.', chats: 3, tasks: 1 },
];

const getInitials = (kind) => {
  const map = { marketing: 'MA', finance: 'FB', legal: 'LA', research: 'RD', hr: 'HC', design: 'TR' };
  return map[kind] || '?';
};

const getAvatarClass = (kind) => {
  const map = { marketing: 'c', finance: 't', legal: 'p', research: 'g', hr: 'r', design: 's' };
  return map[kind] || 't';
};

export default function AgentsPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="page-content">
      {/* Header */}
      <div className="page-head" style={{ marginBottom: '16px' }}>
        <div className="page-title">My Agents</div>
        <div className="page-sub">12 agents across Work, Personal, and Health. Click an agent to open a direct chat or view its activity.</div>
      </div>

      {/* Create button */}
      <button className="td-btn primary" style={{ marginBottom: '20px' }}>+ Create agent</button>

      {/* Search */}
      <div className="sb-search" style={{ marginBottom: '16px' }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <input type="text" placeholder="Search agents…" />
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {[
          { id: 'all', label: 'All', count: 12 },
          { id: 'work', label: 'Work', count: 6 },
          { id: 'personal', label: 'Personal', count: 4 },
          { id: 'health', label: 'Health', count: 2 },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            style={{
              padding: '6px 12px',
              borderRadius: 'var(--r-full)',
              border: 'none',
              background: activeFilter === tab.id ? 'var(--t1)' : 'var(--surface)',
              color: activeFilter === tab.id ? '#fff' : 'var(--t2)',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {tab.label} · {tab.count}
          </button>
        ))}
      </div>

      {/* Work section */}
      {(activeFilter === 'all' || activeFilter === 'work') && (
        <>
          <div style={{ marginBottom: '12px', fontSize: '11px', fontWeight: 700, color: 'var(--t4)', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
            Work
          </div>
          <div className="agent-cards" style={{ marginBottom: '28px' }}>
            {workAgents.map((agent, i) => (
              <Link key={i} to={`/app/agent-chat-${agent.kind === 'marketing' ? 'ma' : agent.kind === 'finance' ? 'fb' : agent.kind === 'legal' ? 'la' : 'rd'}`} className="agent-c" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="agent-c-head">
                  <div className={`agent-c-av av-${getAvatarClass(agent.kind)}`}>
                    {getInitials(agent.kind)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="agent-c-name">{agent.name}</div>
                    <div className="agent-c-role">{agent.role}</div>
                    <div style={{ fontSize: '11px', color: 'var(--t3)', marginTop: '2px' }}>via {agent.provider}</div>
                  </div>
                </div>
                <p style={{ fontSize: '12.5px', color: 'var(--t2)', marginTop: '10px', lineHeight: 1.5, marginBottom: '12px' }}>
                  {agent.desc}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '12px', borderTop: '0.5px solid var(--border)' }}>
                  <span style={{ fontSize: '12px', color: 'var(--t3)' }}>{agent.chats} chats · {agent.tasks} {agent.tasks === 1 ? 'task' : 'tasks'}</span>
                  <span style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 600 }}>Chat →</span>
                </div>
              </Link>
            ))}
            {/* Create agent card */}
            <div className="agent-c" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: '200px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--accent-l)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginBottom: '12px' }}>+</div>
              <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '4px' }}>Create agent</div>
              <div style={{ fontSize: '12px', color: 'var(--t3)' }}>Pick a provider & persona</div>
            </div>
          </div>
        </>
      )}

      {/* Personal section */}
      {(activeFilter === 'all' || activeFilter === 'personal') && (
        <>
          <div style={{ marginBottom: '12px', fontSize: '11px', fontWeight: 700, color: 'var(--t4)', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
            Personal
          </div>
          <div className="agent-cards" style={{ marginBottom: '28px' }}>
            {personalAgents.map((agent, i) => (
              <Link key={i} to={`/app/agent-chat-${agent.kind === 'hr' ? 'hc' : 'tp'}`} className="agent-c" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="agent-c-head">
                  <div className={`agent-c-av av-${getAvatarClass(agent.kind)}`}>
                    {getInitials(agent.kind)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="agent-c-name">{agent.name}</div>
                    <div className="agent-c-role">{agent.role}</div>
                    <div style={{ fontSize: '11px', color: 'var(--t3)', marginTop: '2px' }}>via {agent.provider}</div>
                  </div>
                </div>
                <p style={{ fontSize: '12.5px', color: 'var(--t2)', marginTop: '10px', lineHeight: 1.5, marginBottom: '12px' }}>
                  {agent.desc}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '12px', borderTop: '0.5px solid var(--border)' }}>
                  <span style={{ fontSize: '12px', color: 'var(--t3)' }}>{agent.chats} chats · {agent.tasks} {agent.tasks === 1 ? 'task' : 'tasks'}</span>
                  <span style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 600 }}>Chat →</span>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
