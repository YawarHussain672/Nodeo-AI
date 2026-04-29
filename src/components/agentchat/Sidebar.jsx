import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const pinned = [
  { id: 1, name: 'Q3 Campaign Brief', agents: ['ma', 'fb', 'la'], preview: '@MarketingAI: Brief is ready…', time: '2m', unread: 2 },
];

const conversations = [
  { id: 2, name: 'MarketingAI', agents: ['ma'], preview: 'Drafting the LinkedIn post…', time: '14m' },
  { id: 3, name: 'FinanceBot', agents: ['fb'], preview: 'Q2 analysis complete', time: '1h', unread: 1 },
  { id: 4, name: 'LegalAdvisor', agents: ['la'], preview: 'Contract review complete', time: '3h' },
  { id: 5, name: 'ResearchDesk', agents: ['research'], preview: 'Found 12 competitor launches', time: '5h' },
];

const personal = [
  { id: 6, name: 'HealthCoach', agents: ['hc'], preview: 'Weekly summary ready 🎉', time: '8am' },
  { id: 7, name: 'TravelPlanner', agents: ['tp'], preview: 'Tokyo itinerary saved', time: 'Tue' },
];

const agentList = [
  { id: 'finance', name: 'FinanceBot', role: 'Budget, forecasts', status: 'a' },
  { id: 'marketing', name: 'MarketingAI', role: 'Copy, positioning', status: 'g' },
  { id: 'research', name: 'ResearchDesk', role: 'Market intel', status: 'g' },
  { id: 'legal', name: 'LegalAdvisor', role: 'Compliance', status: 'gr' },
];

export default function Sidebar({ activeTab, onClose }) {
  const [sidebarTab, setSidebarTab] = useState('conv');
  const navigate = useNavigate();
  const location = useLocation();
  
  // Determine which sidebar view to show based on current route
  const pathname = location.pathname;
  const isAgentsPage = pathname.includes('/agents');
  const isTasksPage = pathname.includes('/tasks');
  const isMemoryPage = pathname.includes('/memory');
  const isSettingsPage = pathname.includes('/settings');
  const isNotificationsPage = pathname.includes('/notifications');
  const isIntegrationsPage = pathname.includes('/integrations');
  const isChatPage = !isAgentsPage && !isTasksPage && !isMemoryPage && !isSettingsPage && !isNotificationsPage && !isIntegrationsPage;

  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  // Quick nav link component
  const QuickNavLink = ({ to, label, sub }) => (
    <Link to={to} onClick={handleLinkClick} style={{ display: 'block', padding: '6px 0', textDecoration: 'none' }}>
      <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--t1)' }}>{label}</div>
      <div style={{ fontSize: '11px', color: 'var(--t3)' }}>{sub}</div>
    </Link>
  );

  // Stat item component
  const StatItem = ({ label, value, sub, color }) => (
    <div style={{ padding: '8px 0', borderBottom: '0.5px solid var(--border)' }}>
      <div style={{ fontSize: '11px', color: 'var(--t3)', marginBottom: '2px' }}>{label}</div>
      <div style={{ fontSize: '15px', fontWeight: 600, color: color || 'var(--t1)' }}>{value}</div>
      {sub && <div style={{ fontSize: '11px', color: 'var(--t3)' }}>{sub}</div>}
    </div>
  );

  return (
    <aside className="sidebar">
      {/* Mobile Close Button */}
      <div className="sb-mobile-header">
        <span>Menu</span>
        <button onClick={onClose} className="ico-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      {/* AGENTS PAGE SIDEBAR */}
      {isAgentsPage && (
        <>
          <div className="sb-header" style={{ borderBottom: 'none', paddingBottom: '4px' }}>
            <span className="sb-title">My Agents</span>
          </div>
          <div className="sb-scroll">
            <div style={{ padding: '0 18px 12px', fontSize: '13px', color: 'var(--t2)', borderBottom: '0.5px solid var(--border)' }}>
              Browse and manage your AI agents
            </div>
            
            {/* Quick nav */}
            <div className="sb-group" style={{ paddingTop: '12px' }}>Quick nav</div>
            <div style={{ padding: '0 18px' }}>
              <Link to="/app/chat" onClick={handleLinkClick} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0', textDecoration: 'none', fontSize: '13px', color: 'var(--t1)' }}>
                <span style={{ fontSize: '12px' }}>←</span> Back to chats
              </Link>
              <div style={{ fontSize: '11px', color: 'var(--t3)', paddingLeft: '20px', paddingBottom: '8px' }}>Return to conversations</div>
            </div>
            
            {/* Agents link */}
            <div style={{ padding: '8px 18px', borderBottom: '0.5px solid var(--border)' }}>
              <QuickNavLink to="/app/agents" label="Agents" sub="All agents · 12 configured" />
            </div>
            
            {/* MarketingAI profile link */}
            <div style={{ padding: '8px 18px', borderBottom: '0.5px solid var(--border)' }}>
              <QuickNavLink to="/app/agent-chat" label="MarketingAI profile" sub="GPT-4o" />
            </div>
            
            {/* Tasks link */}
            <div style={{ padding: '8px 18px', borderBottom: '0.5px solid var(--border)' }}>
              <QuickNavLink to="/app/tasks" label="Tasks" sub="Task board · 4 in progress" />
            </div>
            
            {/* Q3 Campaign sub-item */}
            <div style={{ padding: '4px 18px 8px 32px' }}>
              <div style={{ fontSize: '12px', color: 'var(--t2)' }}>Q3 Campaign Brief</div>
              <div style={{ fontSize: '11px', color: 'var(--t3)' }}>72% · 3 agents</div>
            </div>
            
            {/* 6 more link */}
            <div style={{ padding: '4px 18px 12px', borderBottom: '0.5px solid var(--border)' }}>
              <span style={{ fontSize: '12px', color: 'var(--accent)' }}>6 more →</span>
            </div>
            
            {/* Other */}
            <div className="sb-group">Other</div>
            <StatItem label="Cost & usage" value="$47 this month" />
            <StatItem label="Memory" value="5 facts stored" sub="3 more →" />
          </div>
        </>
      )}

      {/* TASKS PAGE SIDEBAR */}
      {isTasksPage && (
        <>
          <div className="sb-header" style={{ borderBottom: 'none', paddingBottom: '4px' }}>
            <span className="sb-title">Tasks</span>
          </div>
          <div className="sb-scroll">
            <div style={{ padding: '0 18px 12px', fontSize: '13px', color: 'var(--t2)', borderBottom: '0.5px solid var(--border)' }}>
              Track delegated work
            </div>
            
            {/* Quick nav */}
            <div className="sb-group" style={{ paddingTop: '12px' }}>Quick nav</div>
            <div style={{ padding: '0 18px' }}>
              <Link to="/app/chat" onClick={handleLinkClick} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0', textDecoration: 'none', fontSize: '13px', color: 'var(--t1)' }}>
                <span style={{ fontSize: '12px' }}>←</span> Back to chats
              </Link>
              <div style={{ fontSize: '11px', color: 'var(--t3)', paddingLeft: '20px', paddingBottom: '8px' }}>Return to conversations</div>
            </div>
            
            {/* Agents link */}
            <div style={{ padding: '8px 18px', borderBottom: '0.5px solid var(--border)' }}>
              <QuickNavLink to="/app/agents" label="Agents" sub="All agents · 12 configured" />
            </div>
            
            {/* MarketingAI profile link */}
            <div style={{ padding: '8px 18px', borderBottom: '0.5px solid var(--border)' }}>
              <QuickNavLink to="/app/agent-chat" label="MarketingAI profile" sub="GPT-4o" />
            </div>
            
            {/* Tasks link - active */}
            <div style={{ padding: '8px 18px', borderBottom: '0.5px solid var(--border)', background: 'var(--surface)' }}>
              <QuickNavLink to="/app/tasks" label="Tasks" sub="Task board · 4 in progress" />
            </div>
            
            {/* Q3 Campaign sub-item */}
            <div style={{ padding: '4px 18px 4px 32px' }}>
              <div style={{ fontSize: '12px', color: 'var(--t2)' }}>Q3 Campaign Brief</div>
              <div style={{ fontSize: '11px', color: 'var(--t3)' }}>72% · 3 agents</div>
            </div>
            
            {/* Approval gates */}
            <div style={{ padding: '4px 18px 4px 32px' }}>
              <div style={{ fontSize: '12px', color: 'var(--t2)' }}>Approval gates</div>
              <div style={{ fontSize: '11px', color: 'var(--amber-t)' }}>Gate 3 waiting</div>
            </div>
            
            {/* Version history */}
            <div style={{ padding: '4px 18px 4px 32px' }}>
              <div style={{ fontSize: '12px', color: 'var(--t2)' }}>Version history</div>
              <div style={{ fontSize: '11px', color: 'var(--t3)' }}>3 deliverables tracked</div>
            </div>
            
            {/* Agent relay log */}
            <div style={{ padding: '4px 18px 4px 32px' }}>
              <div style={{ fontSize: '12px', color: 'var(--t2)' }}>Agent relay log</div>
              <div style={{ fontSize: '11px', color: 'var(--t3)' }}>12 exchanges</div>
            </div>
            
            {/* Disagreements */}
            <div style={{ padding: '4px 18px 4px 32px' }}>
              <div style={{ fontSize: '12px', color: 'var(--t2)' }}>Disagreements</div>
              <div style={{ fontSize: '11px', color: 'var(--red-t)' }}>1 open conflict</div>
            </div>
            
            {/* Task templates */}
            <div style={{ padding: '4px 18px 4px 32px' }}>
              <div style={{ fontSize: '12px', color: 'var(--t2)' }}>Task templates</div>
              <div style={{ fontSize: '11px', color: 'var(--t3)' }}>4 saved</div>
            </div>
            
            {/* Recurring tasks */}
            <div style={{ padding: '4px 18px 12px 32px', borderBottom: '0.5px solid var(--border)' }}>
              <div style={{ fontSize: '12px', color: 'var(--t2)' }}>Recurring tasks</div>
              <div style={{ fontSize: '11px', color: 'var(--t3)' }}>2 active</div>
            </div>
            
            {/* Other */}
            <div className="sb-group">Other</div>
            <StatItem label="Cost & usage" value="$47 this month" />
            <StatItem label="Memory" value="5 facts stored" sub="3 more →" />
          </div>
        </>
      )}

      {/* MEMORY PAGE SIDEBAR */}
      {isMemoryPage && (
        <>
          <div className="sb-header" style={{ borderBottom: 'none', paddingBottom: '4px' }}>
            <span className="sb-title">Memory</span>
          </div>
          <div className="sb-scroll">
            <div style={{ padding: '0 18px 12px', fontSize: '13px', color: 'var(--t2)', borderBottom: '0.5px solid var(--border)' }}>
              What agents know about you
            </div>
            
            {/* Quick nav */}
            <div className="sb-group" style={{ paddingTop: '12px' }}>Quick nav</div>
            <div style={{ padding: '0 18px' }}>
              <Link to="/app/chat" onClick={handleLinkClick} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0', textDecoration: 'none', fontSize: '13px', color: 'var(--t1)' }}>
                <span style={{ fontSize: '12px' }}>←</span> Back to chats
              </Link>
              <div style={{ fontSize: '11px', color: 'var(--t3)', paddingLeft: '20px', paddingBottom: '8px' }}>Return to conversations</div>
            </div>
            
            {/* Agents link */}
            <div style={{ padding: '8px 18px', borderBottom: '0.5px solid var(--border)' }}>
              <QuickNavLink to="/app/agents" label="Agents" sub="All agents · 12 configured" />
            </div>
            
            {/* MarketingAI profile link */}
            <div style={{ padding: '8px 18px', borderBottom: '0.5px solid var(--border)' }}>
              <QuickNavLink to="/app/agent-chat" label="MarketingAI profile" sub="GPT-4o" />
            </div>
            
            {/* Tasks link */}
            <div style={{ padding: '8px 18px', borderBottom: '0.5px solid var(--border)' }}>
              <QuickNavLink to="/app/tasks" label="Tasks" sub="Task board · 4 in progress" />
            </div>
            
            {/* Q3 Campaign sub-item */}
            <div style={{ padding: '4px 18px 8px 32px' }}>
              <div style={{ fontSize: '12px', color: 'var(--t2)' }}>Q3 Campaign Brief</div>
              <div style={{ fontSize: '11px', color: 'var(--t3)' }}>72% · 3 agents</div>
            </div>
            
            {/* 6 more link */}
            <div style={{ padding: '4px 18px 12px', borderBottom: '0.5px solid var(--border)' }}>
              <span style={{ fontSize: '12px', color: 'var(--accent)' }}>6 more →</span>
            </div>
            
            {/* Other */}
            <div className="sb-group">Other</div>
            <StatItem label="Cost & usage" value="$47 this month" />
            <StatItem label="Memory" value="5 facts stored" sub="3 more →" color="var(--accent)" />
            <StatItem label="Notifications" value="2" sub="need attention" color="var(--red-t)" />
            <StatItem label="Integrations" value="6" sub="connected" color="var(--teal-t)" />
            <StatItem label="Settings" value="" sub="Workspace prefs" />
          </div>
        </>
      )}

      {/* SETTINGS PAGE SIDEBAR */}
      {isSettingsPage && (
        <>
          <div className="sb-header" style={{ borderBottom: 'none', paddingBottom: '4px' }}>
            <span className="sb-title">Settings</span>
          </div>
          <div className="sb-scroll">
            <div style={{ padding: '0 18px 12px', fontSize: '13px', color: 'var(--t2)', borderBottom: '0.5px solid var(--border)' }}>
              Workspace preferences
            </div>
            
            {/* Quick nav */}
            <div className="sb-group" style={{ paddingTop: '12px' }}>Quick nav</div>
            <div style={{ padding: '0 18px' }}>
              <Link to="/app/chat" onClick={handleLinkClick} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0', textDecoration: 'none', fontSize: '13px', color: 'var(--t1)' }}>
                <span style={{ fontSize: '12px' }}>←</span> Back to chats
              </Link>
              <div style={{ fontSize: '11px', color: 'var(--t3)', paddingLeft: '20px', paddingBottom: '8px' }}>Return to conversations</div>
            </div>
            
            {/* Agents link */}
            <div style={{ padding: '8px 18px', borderBottom: '0.5px solid var(--border)' }}>
              <QuickNavLink to="/app/agents" label="Agents" sub="All agents · 12 configured" />
            </div>
            
            {/* MarketingAI profile link */}
            <div style={{ padding: '8px 18px', borderBottom: '0.5px solid var(--border)' }}>
              <QuickNavLink to="/app/agent-chat" label="MarketingAI profile" sub="GPT-4o" />
            </div>
            
            {/* Tasks link */}
            <div style={{ padding: '8px 18px', borderBottom: '0.5px solid var(--border)' }}>
              <QuickNavLink to="/app/tasks" label="Tasks" sub="Task board · 4 in progress" />
            </div>
            
            {/* Q3 Campaign sub-item */}
            <div style={{ padding: '4px 18px 8px 32px' }}>
              <div style={{ fontSize: '12px', color: 'var(--t2)' }}>Q3 Campaign Brief</div>
              <div style={{ fontSize: '11px', color: 'var(--t3)' }}>72% · 3 agents</div>
            </div>
            
            {/* 6 more link */}
            <div style={{ padding: '4px 18px 12px', borderBottom: '0.5px solid var(--border)' }}>
              <span style={{ fontSize: '12px', color: 'var(--accent)' }}>6 more →</span>
            </div>
            
            {/* Other */}
            <div className="sb-group">Other</div>
            <StatItem label="Cost & usage" value="$47 this month" />
            <StatItem label="Memory" value="5 facts stored" sub="3 more →" />
            <StatItem label="Notifications" value="2" sub="need attention" color="var(--red-t)" />
            <StatItem label="Integrations" value="6" sub="connected" color="var(--teal-t)" />
            <div style={{ padding: '8px 18px', background: 'var(--surface)' }}>
              <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--accent)' }}>Settings</div>
              <div style={{ fontSize: '11px', color: 'var(--t3)' }}>Workspace prefs</div>
            </div>
          </div>
        </>
      )}

      {/* CHAT PAGE SIDEBAR (default) */}
      {isChatPage && (
        <>
          {/* Header */}
          <div className="sb-header">
            <span className="sb-title">AgentChat</span>
            <div className="sb-actions">
              <button className="ico-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </button>
              <button 
                onClick={() => navigate('/app/agents')}
                className="ico-btn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="sb-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input 
              type="text" 
              placeholder="Search agents, chats…" 
            />
            <span style={{ fontSize: '11px', color: 'var(--t4)', fontWeight: 500 }}>⌘K</span>
          </div>

          {/* Tabs */}
          <div className="sb-tabs">
            <button 
              onClick={() => setSidebarTab('conv')}
              className={`sb-tab ${sidebarTab === 'conv' ? 'active' : ''}`}
            >
              Chats
            </button>
            <button 
              onClick={() => setSidebarTab('agents')}
              className={`sb-tab ${sidebarTab === 'agents' ? 'active' : ''}`}
            >
              Agents
            </button>
          </div>

          {/* Scrollable content */}
          <div className="sb-scroll">
        {sidebarTab === 'conv' ? (
          <>
            {/* Pinned */}
            <div className="sb-group">
              Pinned
              <span className="add">+</span>
            </div>
            {pinned.map((conv) => (
              <Link
                key={conv.id}
                to="/app/chat"
                onClick={handleLinkClick}
                className={`conv ${conv.active ? 'active' : ''}`}
              >
                {conv.agents.length === 1 ? (
                  <div className={`av av-${conv.agents[0] === 'ma' ? 'p' : conv.agents[0] === 'fb' ? 't' : conv.agents[0] === 'la' ? 'b' : 'g'}`}>
                    {conv.agents[0] === 'ma' ? 'MA' : conv.agents[0] === 'fb' ? 'FB' : conv.agents[0] === 'la' ? 'LA' : 'A'}
                  </div>
                ) : (
                  <div className="av av-multi">
                    {conv.agents.length}
                  </div>
                )}
                <div className="c-meta">
                  <div className="c-name">{conv.name}</div>
                  <div className="c-prev">{conv.preview}</div>
                </div>
                <div className="c-right">
                  <span className="c-time">{conv.time}</span>
                  {conv.unread > 0 && (
                    <span className="ubadge">{conv.unread}</span>
                  )}
                </div>
              </Link>
            ))}

            {/* Chats */}
            <div className="sb-group">Chats</div>
            {conversations.map((conv) => (
              <Link
                key={conv.id}
                to="/app/chat"
                onClick={handleLinkClick}
                className="conv"
              >
                {conv.agents.length === 1 ? (
                  <div className={`av av-${conv.agents[0] === 'ma' ? 'p' : conv.agents[0] === 'fb' ? 't' : conv.agents[0] === 'la' ? 'b' : conv.agents[0] === 'research' ? 'g' : 's'}`}>
                    {conv.agents[0] === 'ma' ? 'MA' : conv.agents[0] === 'fb' ? 'FB' : conv.agents[0] === 'la' ? 'LA' : conv.agents[0] === 'research' ? 'RD' : 'A'}
                  </div>
                ) : (
                  <div className="av av-multi">{conv.agents.length}</div>
                )}
                <div className="c-meta">
                  <div className="c-name">{conv.name}</div>
                  <div className="c-prev">{conv.preview}</div>
                </div>
                <div className="c-right">
                  <span className="c-time">{conv.time}</span>
                  {conv.unread > 0 && (
                    <span className="ubadge">{conv.unread}</span>
                  )}
                </div>
              </Link>
            ))}

            {/* Personal */}
            <div className="sb-group">Personal</div>
            {personal.map((conv) => (
              <Link
                key={conv.id}
                to="/app/chat"
                onClick={handleLinkClick}
                className="conv"
              >
                <div className={`av av-${conv.agents[0] === 'hc' ? 'c' : 's'}`}>
                  {conv.agents[0] === 'hc' ? 'HC' : 'TR'}
                </div>
                <div className="c-meta">
                  <div className="c-name">{conv.name}</div>
                  <div className="c-prev">{conv.preview}</div>
                </div>
                <div className="c-right">
                  <span className="c-time">{conv.time}</span>
                </div>
              </Link>
            ))}
          </>
        ) : (
          <>
            {/* Group label */}
            <div className="sb-group">Work · 4 agents</div>

            {/* Agents list */}
            {agentList.map((agent) => (
              <Link
                key={agent.id}
                to={`/app/agent-${agent.id === 'finance' ? 'chat-fb' : agent.id === 'marketing' ? 'chat' : 'chat'}`}
                onClick={handleLinkClick}
                className="conv"
              >
                <div className={`av av-${agent.id === 'marketing' ? 'p' : agent.id === 'finance' ? 't' : agent.id === 'research' ? 'g' : 'b'}`}>
                  {agent.id === 'marketing' ? 'MA' : agent.id === 'finance' ? 'FB' : agent.id === 'research' ? 'RD' : 'LA'}
                  <div className={`sdot ${agent.status}`}></div>
                </div>
                <div className="c-meta">
                  <div className="c-name">{agent.name}</div>
                  <div className="c-prev">{agent.role}</div>
                </div>
              </Link>
            ))}

            {/* Add agent button */}
            <button 
              onClick={() => navigate('/app/agents')}
              className="conv"
              style={{ color: 'var(--t4)' }}
            >
              <div 
                className="av"
                style={{ border: '0.5px dashed var(--border2)', background: 'transparent' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
                </svg>
              </div>
              <span className="c-name" style={{ fontWeight: 400 }}>Add agent</span>
            </button>
          </>
        )}
          </div>
        </>
      )}
    </aside>
  );
}
