import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const agentLog = [
  { agent: 'ma', name: 'MarketingAI', time: '10:14 AM', text: 'Drafted strategy section — 3 phases with timeline.' },
  { agent: 'fb', name: 'FinanceBot', time: '10:08 AM', text: 'Updated budget model. $42k approved allocation attached.' },
  { agent: 'la', name: 'LegalAdvisor', time: '9:52 AM', text: 'Reviewed compliance section. One flag — see comments.' },
];

const deliverables = [
  { name: 'Campaign strategy', sub: 'Docx · 12kb', status: 'Ready', color: 'var(--teal-bg)', textColor: 'var(--teal-t)' },
  { name: 'Budget sheet', sub: 'Sheets · linked', status: 'Ready', color: 'var(--teal-bg)', textColor: 'var(--teal-t)' },
];

export default function TaskDetailPage({ openContext }) {
  const [activeTab, setActiveTab] = useState('all');
  const [chatMsgs, setChatMsgs] = useState([
    { type: 'system', text: 'Task created · 10:12 AM' },
    { type: 'you', text: '@all I need the brief done by 2pm. Top priority — board deck tomorrow.', time: '10:12' },
    { type: 'agent', agent: 'ma', name: 'MarketingAI', text: 'Understood. Strategy first draft in ~15 mins. @FinanceBot please have budget ready by 10:30.', time: '10:13', color: 'var(--purple-t)', bg: 'var(--purple-bg)' },
    { type: 'agent', agent: 'fb', name: 'FinanceBot', text: 'On it. Pulling Q2 actuals now.', time: '10:14', color: 'var(--teal-t)', bg: 'var(--teal-bg)' },
    { type: 'you', text: 'Uploaded brand-guidelines-v4.pdf — make sure all three of you use the updated logo clearance rules.', time: '10:18' },
    { type: 'agent', agent: 'ma', name: 'MarketingAI', text: 'Got the file. Updated creative direction with new clearance zones. Section 3 revised.', time: '10:18', color: 'var(--purple-t)', bg: 'var(--purple-bg)' },
    { type: 'agent', agent: 'la', name: 'LegalAdvisor', text: '⚠️ Quick flag: the new brand file mentions a partnership with Salesforce. Is that public yet? If not I need to redact it from the brief before shipping.', time: '10:21', color: 'var(--blue-t)', bg: 'var(--blue-bg)' },
    { type: 'you', text: 'Good catch. Not public. Please redact all mentions. @MarketingAI update the copy accordingly.', time: '10:22' },
  ]);
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="task-detail">
      {/* Main content */}
      <div className="task-detail-main">
        {/* Back link */}
        <Link to="/app/tasks" className="back-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
          </svg>
          Back to Tasks
        </Link>

        {/* Header */}
        <div className="task-detail-header">
          <div className="task-detail-info">
            <span className="status-badge active">● Active</span>
            <h1 className="task-detail-title">Q3 Campaign Brief</h1>
            <p className="task-detail-desc">
              Multi-agent brief with MarketingAI, FinanceBot, and LegalAdvisor. 
              Strategy, budget, and compliance sign-off required before shipping.
            </p>
          </div>
          <div className="task-detail-actions">
            <button className="btn btn-secondary">Edit</button>
            <button className="btn btn-primary">Mark complete</button>
          </div>
        </div>

        {/* Grid */}
        <div className="task-detail-grid">
          {/* Left column */}
          <div className="task-detail-left">
            {/* Progress */}
            <div className="panel">
              <h3>Progress <span>2 of 3 subtasks</span></h3>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '66%' }} />
              </div>
              <div className="progress-meta">
                <span>66% complete</span>
                <span>Due today</span>
              </div>
            </div>

            {/* Subtasks */}
            <div className="panel">
              <h3>Subtasks</h3>
              <div className="subtasks">
                {[
                  { done: true, text: 'Strategy outline', agent: 'MarketingAI' },
                  { done: true, text: 'Budget approval', agent: 'FinanceBot' },
                  { done: false, text: 'Legal compliance check', agent: 'LegalAdvisor' },
                ].map((task, i) => (
                  <label key={i} className={`subtask ${task.done ? 'done' : ''}`}>
                    <span className="subtask-check">{task.done && '✓'}</span>
                    <span className="subtask-text">{task.text}</span>
                    <span className="subtask-agent">{task.agent}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Agent work log */}
            <div className="panel">
              <h3>Agent work log</h3>
              <div className="log-list">
                {agentLog.map((log, i) => (
                  <div key={i} className="log-item">
                    <div className={`av av-${log.agent} av-xs`}>
                      {log.agent === 'ma' ? 'MA' : log.agent === 'fb' ? 'FB' : 'LA'}
                    </div>
                    <div className="log-body">
                      <div className="log-header">
                        <span className="log-name">{log.name}</span>
                        <span className="log-time">{log.time}</span>
                      </div>
                      <p className="log-text">{log.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="task-detail-right">
            {/* Assigned agents */}
            <div className="panel">
              <h4>Assigned agents</h4>
              {[
                { kind: 'ma', name: 'MarketingAI', role: 'Strategy', status: 'Working', statusClass: 'working' },
                { kind: 'fb', name: 'FinanceBot', role: 'Budget', status: 'Done', statusClass: 'done' },
                { kind: 'la', name: 'LegalAdvisor', role: 'Compliance', status: 'Working', statusClass: 'working' },
              ].map((agent, i) => (
                <div key={i} className="agent-row">
                  <div className={`av av-${agent.kind} av-xs`}>
                    {agent.kind === 'ma' ? 'MA' : agent.kind === 'fb' ? 'FB' : 'LA'}
                  </div>
                  <div className="agent-row-info">
                    <div className="agent-row-name">{agent.name}</div>
                    <div className="agent-row-role">{agent.role}</div>
                  </div>
                  <span className={`agent-row-status ${agent.statusClass}`}>{agent.status}</span>
                </div>
              ))}
            </div>

            {/* Deliverables */}
            <div className="panel">
              <h4>Deliverables</h4>
              {deliverables.map((file, i) => (
                <div key={i} className="file-row">
                  <div className="file-icon" style={{ background: file.color }}>📄</div>
                  <div className="file-info">
                    <div className="file-name">{file.name}</div>
                    <div className="file-meta">{file.sub}</div>
                  </div>
                  <span className="file-status" style={{ background: file.color, color: file.textColor }}>{file.status}</span>
                </div>
              ))}
            </div>

            {/* Meta */}
            <div className="panel">
              <h4>Details</h4>
              {[
                { key: 'Created', value: 'Today, 10:12 AM' },
                { key: 'Due', value: 'Today, 2:00 PM' },
                { key: 'Priority', value: 'High' },
                { key: 'Tags', value: 'Q3, Campaign, Board' },
              ].map((row, i) => (
                <div key={i} className="detail-row">
                  <span>{row.key}</span>
                  <span>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Task chat panel */}
      <div className="task-chat-panel">
        {/* Panel header */}
        <div className="task-chat-header">
          <div className="task-chat-title">Task chat</div>
          <div className="task-chat-tabs">
            {[
              { id: 'all', label: 'All agents' },
              { id: 'ma', label: 'MA', agent: 'ma' },
              { id: 'la', label: 'LA', agent: 'la' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`task-chat-tab ${activeTab === tab.id ? 'active' : ''}`}
              >
                {tab.agent && (
                  <div className={`av av-${tab.agent} av-xs`}>
                    {tab.agent === 'ma' ? 'MA' : tab.agent === 'fb' ? 'FB' : 'LA'}
                  </div>
                )}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chat messages */}
        <div className="task-chat-messages">
          {chatMsgs.map((msg, i) => {
            if (msg.type === 'system') {
              return (
                <div key={i} className="task-chat-system">{msg.text}</div>
              );
            }
            if (msg.type === 'you') {
              return (
                <div key={i} className="task-chat-msg you">
                  <div className="task-chat-msg-body">
                    <div className="task-chat-msg-lbl">You · {msg.time}</div>
                    <div className="bubble b-you">{msg.text}</div>
                  </div>
                  <div className="av av-you av-xs">P</div>
                </div>
              );
            }
            return (
              <div key={i} className="task-chat-msg">
                <div className={`av av-${msg.agent} av-xs`}>
                  {msg.agent === 'ma' ? 'MA' : msg.agent === 'fb' ? 'FB' : 'LA'}
                </div>
                <div className="task-chat-msg-body">
                  <div className="task-chat-msg-lbl" style={{ color: msg.color }}>{msg.name} · {msg.time}</div>
                  <div className="bubble" style={{ background: msg.bg }}>{msg.text}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Composer */}
        <div className="task-chat-composer">
          {/* Quick actions */}
          <div className="cmd-row">
            {['⏸ Pause', '⇄ Reassign', '? Ask status'].map((action, i) => (
              <button key={i} className="cmd">{action}</button>
            ))}
          </div>

          {/* Agent select + input */}
          <div className="task-chat-input-row">
            <select className="task-chat-select">
              <option>@ All agents</option>
              <option>@ MarketingAI</option>
              <option>@ FinanceBot</option>
              <option>@ LegalAdvisor</option>
            </select>
            <label className="task-chat-attach">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/>
              </svg>
              File
            </label>
          </div>

          {/* Input */}
          <div className="input-wrap">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Message the task agents..."
              onKeyDown={(e) => e.key === 'Enter' && setInputValue('')}
            />
            <button className="send">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
