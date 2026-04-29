import React from 'react';
import { Link } from 'react-router-dom';

const todoTasks = [
  { id: 1, title: 'Review Q4 vendor contract', agent: 'la', agentName: 'LegalAdvisor', status: 'Waiting on you', time: '2h ago' },
  { id: 2, title: 'Competitor landscape analysis', agent: 'rd', agentName: 'ResearchDesk', status: 'Due today', time: '4h' },
  { id: 3, title: 'Book Tokyo flights', agent: 'tr', agentName: 'TravelPlanner', status: 'Due Friday', time: '1d' },
];

const doingTasks = [
  { id: 4, title: 'Q3 Campaign Brief', agents: ['ma', 'fb', 'la'], progress: 72, time: '2m ago' },
  { id: 5, title: 'Analyse Q2 ad spend', agent: 'fb', agentName: 'FinanceBot', progress: 40, time: '15m ago' },
  { id: 6, title: 'Draft vendor outreach email', agent: 'ma', agentName: 'MarketingAI', progress: 60, time: '30m ago' },
];

const doneTasks = [
  { id: 7, title: 'Weekly health summary', agent: 'hc', agentName: 'HealthCoach', status: 'Ready to review', time: '1h ago' },
  { id: 8, title: 'Investor one-pager', agent: 'ma', agentName: 'MarketingAI', status: 'Approved', time: 'Yesterday' },
  { id: 9, title: 'Vendor contract first draft', agent: 'la', agentName: 'LegalAdvisor', status: 'Approved', time: 'Mon' },
];

const getAvatarClass = (agent) => {
  const map = { ma: 'c', fb: 't', la: 'p', rd: 'g', tr: 's', hc: 'r' };
  return map[agent] || 't';
};

const getInitials = (agent) => {
  const map = { ma: 'MA', fb: 'FB', la: 'LA', rd: 'RD', tr: 'TR', hc: 'HC' };
  return map[agent] || 'A';
};

export default function TasksPage() {
  return (
    <div className="page-content">
      {/* Header */}
      <div className="page-head" style={{ marginBottom: '20px' }}>
        <div className="page-title">Tasks</div>
        <div className="page-sub">Work delegated to your agents. Agents ping you in chat when something needs your attention.</div>
      </div>

      {/* Create button */}
      <button className="td-btn primary" style={{ marginBottom: '20px' }}>+ Delegate task</button>

      {/* Stats row */}
      <div className="stat-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '24px' }}>
        <div className="stat">
          <div className="stat-l">In progress</div>
          <div className="stat-v">4</div>
          <div className="stat-s">3 agents working</div>
        </div>
        <div className="stat">
          <div className="stat-l">Ready to review</div>
          <div className="stat-v" style={{ color: 'var(--accent)' }}>2</div>
          <div className="stat-s">Needs your input</div>
        </div>
        <div className="stat">
          <div className="stat-l">Done this week</div>
          <div className="stat-v">18</div>
          <div className="stat-s" style={{ color: 'var(--teal-t)' }}>+6 vs last week</div>
        </div>
      </div>

      {/* Task board */}
      <div className="task-board">
        {/* To do column */}
        <div className="task-col">
          <div className="task-col-head">
            <span className="task-col-title" style={{ color: 'var(--t4)' }}>To do</span>
            <span className="task-col-ct">3</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {todoTasks.map((task) => (
              <Link key={task.id} to="/app/task-detail" className="task-c" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="task-c-title">{task.title}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                  <div className={`av av-${getAvatarClass(task.agent)} av-xs`}>{getInitials(task.agent)}</div>
                  <span style={{ fontSize: '12px', color: 'var(--t2)' }}>{task.agentName}</span>
                </div>
                <div className="task-c-foot" style={{ marginTop: '10px' }}>
                  <span style={{ color: task.status === 'Waiting on you' ? 'var(--accent)' : 'var(--t3)' }}>{task.status}</span>
                  <span>{task.time}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* In progress column */}
        <div className="task-col">
          <div className="task-col-head">
            <span className="task-col-title" style={{ color: 'var(--amber-t)' }}>In progress</span>
            <span className="task-col-ct">4</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {doingTasks.map((task) => (
              <Link key={task.id} to="/app/task-detail" className="task-c" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="task-c-title">{task.title}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '8px' }}>
                  {task.agents ? (
                    task.agents.map((agent, i) => (
                      <div key={i} className={`av av-${getAvatarClass(agent)} av-xs`}>{getInitials(agent)}</div>
                    ))
                  ) : (
                    <div className={`av av-${getAvatarClass(task.agent)} av-xs`}>{getInitials(task.agent)}</div>
                  )}
                  <span style={{ fontSize: '12px', color: 'var(--t2)', marginLeft: '4px' }}>{task.agents ? `${task.agents.length} agents` : task.agentName}</span>
                </div>
                <div className="task-prog" style={{ marginTop: '10px' }}>
                  <div className="task-prog-fill" style={{ width: `${task.progress}%`, background: 'var(--accent)' }} />
                </div>
                <div className="task-c-foot">
                  <span>{task.progress}% · click to view detail</span>
                  <span>{task.time}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Done column */}
        <div className="task-col">
          <div className="task-col-head">
            <span className="task-col-title" style={{ color: 'var(--teal-t)' }}>Done</span>
            <span className="task-col-ct">18</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {doneTasks.map((task) => (
              <Link key={task.id} to="/app/task-detail" className="task-c" style={{ textDecoration: 'none', color: 'inherit', opacity: 0.8 }}>
                <div className="task-c-title" style={{ textDecoration: 'line-through' }}>{task.title}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                  <div className={`av av-${getAvatarClass(task.agent)} av-xs`}>{getInitials(task.agent)}</div>
                  <span style={{ fontSize: '12px', color: 'var(--t2)' }}>{task.agentName}</span>
                </div>
                <div className="task-c-foot" style={{ marginTop: '10px' }}>
                  <span style={{ color: 'var(--teal-t)' }}>{task.status}</span>
                  <span>{task.time}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
