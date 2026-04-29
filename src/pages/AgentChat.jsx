import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import NavRail from '../components/agentchat/NavRail';
import Sidebar from '../components/agentchat/Sidebar';
import ChatPage from '../components/agentchat/pages/ChatPage';
import AgentsPage from '../components/agentchat/pages/AgentsPage';
import TasksPage from '../components/agentchat/pages/TasksPage';
import MemoryPage from '../components/agentchat/pages/MemoryPage';
import IntegrationsPage from '../components/agentchat/pages/IntegrationsPage';
import SettingsPage from '../components/agentchat/pages/SettingsPage';
import TaskDetailPage from '../components/agentchat/pages/TaskDetailPage';
import AgentChatPage from '../components/agentchat/pages/AgentChatPage';
import NotificationsPage from '../components/agentchat/pages/NotificationsPage';
import AgentProfilePage from '../components/agentchat/pages/AgentProfilePage';

export default function AgentChat() {
  const [activeTab, setActiveTab] = useState('chat');
  const [contextOpen, setContextOpen] = useState(false);
  const [contextTab, setContextTab] = useState('Context');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app">
      <NavRail activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Mobile Sidebar Overlay */}
      <div 
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />
      
      {/* Sidebar with mobile class */}
      <div className={`sidebar-wrapper ${sidebarOpen ? 'open' : ''}`}>
        <Sidebar activeTab={activeTab} onClose={() => setSidebarOpen(false)} />
      </div>
      
      <main className="main">
        {/* Mobile Header with Menu Button */}
        <div className="mobile-header">
          <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
          <span>Nodeo</span>
        </div>
        <Routes>
          <Route path="/" element={<Navigate to="chat" replace />} />
          <Route path="chat" element={<ChatPage openContext={() => setContextOpen(true)} />} />
          <Route path="agents" element={<AgentsPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="task-detail" element={<TaskDetailPage openContext={() => setContextOpen(true)} />} />
          <Route path="memory" element={<MemoryPage />} />
          <Route path="integrations" element={<IntegrationsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="agent-chat" element={<AgentChatPage openContext={() => setContextOpen(true)} />} />
          <Route path="agent-chat-fb" element={<AgentChatPage kind="finance" openContext={() => setContextOpen(true)} />} />
          <Route path="agent-chat-hc" element={<AgentChatPage kind="health" openContext={() => setContextOpen(true)} />} />
          <Route path="agent-profile" element={<AgentProfilePage openContext={() => setContextOpen(true)} />} />
          <Route path="notifications" element={<NotificationsPage />} />
        </Routes>
      </main>

      {/* Context Drawer */}
      <div 
        className={`ctx-overlay ${contextOpen ? 'open' : ''}`}
        onClick={() => setContextOpen(false)}
      />
      <div 
        className={`ctx-drawer ${contextOpen ? 'open' : ''}`}
      >
        {/* Drawer Header */}
        <div className="ctx-head">
          <div className="ctx-head-title">Context & Memory</div>
          <button className="ctx-close" onClick={() => setContextOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="ctx-tabs">
          {['Context', 'Memory', 'Activity'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setContextTab(tab)}
              className={`ctx-tab ${contextTab === tab ? 'active' : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="ctx-body">
          {contextTab === 'Context' && (
            <>
          <div className="ctx-section">
            <h4>Active context in this thread</h4>
            <span className="ctx-tag t-lock">🔒 Role: Growth Lead</span>
            <span className="ctx-tag t-active">Q3 goals</span>
            <span className="ctx-tag t-info">Budget sheet</span>
            <span className="ctx-tag t-active">Brand voice</span>
            <span className="ctx-tag t-active">Past campaigns</span>
            <div style={{ fontSize: '11px', color: 'var(--t4)', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--dot-g)', display: 'inline-block' }}></span>
              5 of 8 context items active
            </div>
          </div>

          <div className="ctx-section">
            <h4>Add context</h4>
            <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
              <div className="ctx-tag" style={{ background: 'var(--bg2)', color: 'var(--t3)', border: '0.5px dashed var(--border2)' }}>+ Upload doc</div>
              <div className="ctx-tag" style={{ background: 'var(--bg2)', color: 'var(--t3)', border: '0.5px dashed var(--border2)' }}>+ Link Notion</div>
              <div className="ctx-tag" style={{ background: 'var(--bg2)', color: 'var(--t3)', border: '0.5px dashed var(--border2)' }}>+ Add URL</div>
            </div>
          </div>

          <div className="ctx-section">
            <h4>Context health</h4>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '6px' }}>
              <div style={{ flex: '1', padding: '8px', background: 'var(--teal-bg)', borderRadius: 'var(--r-sm)', textAlign: 'center' }}>
                <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--teal-t)' }}>5</div>
                <div style={{ fontSize: '10px', color: 'var(--teal-t)', fontWeight: 500 }}>Active</div>
              </div>
              <div style={{ flex: '1', padding: '8px', background: 'var(--bg2)', borderRadius: 'var(--r-sm)', textAlign: 'center' }}>
                <div style={{ fontSize: '18px', fontWeight: 700 }}>3</div>
                <div style={{ fontSize: '10px', color: 'var(--t4)', fontWeight: 500 }}>Idle</div>
              </div>
              <div style={{ flex: '1', padding: '8px', background: 'var(--amber-bg)', borderRadius: 'var(--r-sm)', textAlign: 'center' }}>
                <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--amber-t)' }}>1</div>
                <div style={{ fontSize: '10px', color: 'var(--amber-t)', fontWeight: 500 }}>Locked</div>
              </div>
            </div>
          </div>

          <div className="ctx-section">
            <h4>What agents know about you</h4>
            <div className="mem-item locked">
              <span className="mem-lbl" style={{ color: 'var(--teal-t)', fontWeight: 600 }}>🔒 Role</span>
              <span className="mem-val">Growth Lead</span>
            </div>
            <div className="mem-item">
              <span className="mem-lbl">Industry</span>
              <span className="mem-val">B2B SaaS</span>
              <button className="mem-btn">Edit</button>
            </div>
            <div className="mem-item">
              <span className="mem-lbl">Team size</span>
              <span className="mem-val">12 people</span>
              <button className="mem-btn">Edit</button>
            </div>
            <div className="mem-item">
              <span className="mem-lbl">Timezone</span>
              <span className="mem-val">IST, Delhi</span>
              <button className="mem-btn">Edit</button>
            </div>
            <a className="edit-link">Manage all memory →</a>
          </div>

          <div className="ctx-section">
            <h4>Active project context</h4>
            <div className="mem-item">
              <span className="mem-lbl">Q3 Campaign</span>
              <span className="mem-val">$42k · Aug 1 launch</span>
            </div>
            <div className="mem-item">
              <span className="mem-lbl">Tokyo trip</span>
              <span className="mem-val">Oct 12–20</span>
            </div>
          </div>

          <div className="ctx-section">
            <h4>Live agent activity</h4>
            <div className="act-row">
              <div className="act-dot pulse" style={{ background: 'var(--purple-t)' }}></div>
              <div>MarketingAI finalising brief</div>
            </div>
            <div className="act-row">
              <div className="act-dot" style={{ background: 'var(--dot-g)' }}></div>
              <div>FinanceBot pinned budget sheet</div>
              <span className="act-t">2m</span>
            </div>
            <div className="act-row">
              <div className="act-dot pulse" style={{ background: 'var(--blue-t)' }}></div>
              <div>LegalAdvisor reviewing creative</div>
            </div>
            <div className="act-row">
              <div className="act-dot" style={{ background: 'var(--dot-gr)' }}></div>
              <div>ResearchDesk on standby</div>
              <span className="act-t">idle</span>
            </div>
          </div>

          <div className="ctx-section">
            <h4>Notifications</h4>
            <div className="act-row">
              <div className="act-dot" style={{ background: 'var(--dot-g)' }}></div>
              <div>TravelPlanner: Tokyo itinerary ready</div>
              <span className="act-t">1h</span>
            </div>
            <div className="act-row">
              <div className="act-dot" style={{ background: 'var(--purple-t)' }}></div>
              <div>HealthCoach: Weekly check-in</div>
              <span className="act-t">New</span>
            </div>
          </div>
            </>
          )}

          {contextTab === 'Memory' && (
            <>
              <div className="ctx-section">
                <h4>Personal facts</h4>
                <div className="mem-item locked">
                  <span className="mem-lbl" style={{ color: 'var(--teal-t)', fontWeight: 600 }}>🔒 Role</span>
                  <span className="mem-val">Growth Lead</span>
                </div>
                <div className="mem-item">
                  <span className="mem-lbl">Industry</span>
                  <span className="mem-val">B2B SaaS</span>
                  <button className="mem-btn">Edit</button>
                </div>
                <div className="mem-item">
                  <span className="mem-lbl">Team size</span>
                  <span className="mem-val">12 people</span>
                  <button className="mem-btn">Edit</button>
                </div>
                <div className="mem-item">
                  <span className="mem-lbl">Timezone</span>
                  <span className="mem-val">IST, Delhi</span>
                  <button className="mem-btn">Edit</button>
                </div>
                <div className="mem-item">
                  <span className="mem-lbl">Tone</span>
                  <span className="mem-val">Direct, no fluff. Bullets OK.</span>
                  <button className="mem-btn">Edit</button>
                </div>
              </div>

              <div className="ctx-section">
                <h4>Projects</h4>
                <div className="mem-item">
                  <span className="mem-lbl">Q3 Campaign</span>
                  <span className="mem-val">$42k budget, launch Aug 1, LinkedIn-primary</span>
                  <button className="mem-btn">Archive</button>
                </div>
                <div className="mem-item">
                  <span className="mem-lbl">Tokyo trip</span>
                  <span className="mem-val">Oct 12–20, 2 adults, foodie focus</span>
                  <button className="mem-btn">Archive</button>
                </div>
                <button style={{ marginTop: '8px', fontSize: '12px', color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer' }}>+ Add project</button>
              </div>

              <div className="ctx-section">
                <h4>How memory works</h4>
                <p style={{ fontSize: '12px', color: 'var(--t3)', lineHeight: 1.5 }}>
                  Everything you tell your agents gets saved here. Lock items to protect them — locked facts are never overwritten even if an agent misunderstands. All data lives encrypted in your workspace.
                </p>
              </div>

              <div className="ctx-section">
                <h4>Privacy</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: 'var(--t2)' }}>
                  <span>🔐 Encrypted at rest (AES-256)</span>
                  <span>🙈 Never used for model training</span>
                  <span>📤 Export anytime as JSON</span>
                  <span>🗑 Delete items or wipe all</span>
                </div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                  <button className="btn btn-secondary" style={{ fontSize: '11px' }}>Export memory</button>
                  <button className="btn btn-ghost" style={{ fontSize: '11px', color: 'var(--red-t)' }}>Wipe all</button>
                </div>
              </div>
            </>
          )}

          {contextTab === 'Activity' && (
            <>
              <div className="ctx-section">
                <h4>Recent agent actions</h4>
                <div className="act-row">
                  <div className="act-dot" style={{ background: 'var(--dot-g)' }}></div>
                  <div>FinanceBot exported Q2 analysis</div>
                  <span className="act-t">5m</span>
                </div>
                <div className="act-row">
                  <div className="act-dot" style={{ background: 'var(--dot-g)' }}></div>
                  <div>MarketingAI created Q3 Campaign Brief task</div>
                  <span className="act-t">12m</span>
                </div>
                <div className="act-row">
                  <div className="act-dot" style={{ background: 'var(--dot-g)' }}></div>
                  <div>LegalAdvisor completed contract review</div>
                  <span className="act-t">1h</span>
                </div>
                <div className="act-row">
                  <div className="act-dot" style={{ background: 'var(--dot-g)' }}></div>
                  <div>ResearchDesk updated competitor analysis</div>
                  <span className="act-t">3h</span>
                </div>
                <div className="act-row">
                  <div className="act-dot" style={{ background: 'var(--dot-g)' }}></div>
                  <div>HealthCoach generated weekly summary</div>
                  <span className="act-t">Yesterday</span>
                </div>
              </div>

              <div className="ctx-section">
                <h4>Your actions</h4>
                <div className="act-row">
                  <div className="act-dot" style={{ background: 'var(--t4)' }}></div>
                  <div>You approved Q3 Campaign Brief</div>
                  <span className="act-t">2h</span>
                </div>
                <div className="act-row">
                  <div className="act-dot" style={{ background: 'var(--t4)' }}></div>
                  <div>You created Tokyo trip itinerary task</div>
                  <span className="act-t">Yesterday</span>
                </div>
              </div>

              <div className="ctx-section">
                <h4>System events</h4>
                <div className="act-row">
                  <div className="act-dot" style={{ background: 'var(--border)' }}></div>
                  <div>Memory synced across all agents</div>
                  <span className="act-t">Daily</span>
                </div>
                <div className="act-row">
                  <div className="act-dot" style={{ background: 'var(--border)' }}></div>
                  <div>Weekly usage report generated</div>
                  <span className="act-t">Mon</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
