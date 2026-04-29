import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { id: 'chat', icon: 'message', label: 'Chats', path: '/app/chat' },
  { id: 'agents', icon: 'bot', label: 'Agents', path: '/app/agents' },
  { id: 'tasks', icon: 'check', label: 'Tasks', path: '/app/tasks' },
  { id: 'memory', icon: 'brain', label: 'Memory', path: '/app/memory' },
];

const bottomItems = [
  { id: 'notifications', icon: 'bell', label: 'Alerts', path: '/app/notifications', hasPip: true },
  { id: 'integrations', icon: 'plug', label: 'Apps', path: '/app/integrations' },
  { id: 'settings', icon: 'settings', label: 'Prefs', path: '/app/settings' },
];

const IconSvg = ({ name }) => {
  const icons = {
    message: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
      </svg>
    ),
    bot: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
      </svg>
    ),
    brain: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
      </svg>
    ),
    plug: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
      </svg>
    ),
    bell: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
      </svg>
    ),
    settings: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572 1.065z"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
  };
  return icons[name] || null;
};

export default function NavRail({ activeTab, setActiveTab }) {
  const location = useLocation();
  
  const isActive = (itemId) => {
    const path = location.pathname;
    if (itemId === 'chat' && (path === '/app' || path === '/app/' || path.includes('/app/chat'))) return true;
    if (itemId === 'agents' && path.includes('/app/agent')) return true;
    if (itemId === 'tasks' && path.includes('/app/task')) return true;
    if (itemId === 'memory' && path.includes('/app/memory')) return true;
    if (itemId === 'integrations' && path.includes('/app/integrations')) return true;
    if (itemId === 'notifications' && path.includes('/app/notifications')) return true;
    if (itemId === 'settings' && path.includes('/app/settings')) return true;
    return false;
  };

  return (
    <nav className="nav">
      {/* Logo */}
      <Link to="/" className="nav-logo">
        AC
      </Link>

      {/* Main nav items */}
      {navItems.map((item) => (
        <Link
          key={item.id}
          to={item.path}
          onClick={() => setActiveTab(item.id)}
          className={`nav-item ${isActive(item.id) ? 'active' : ''}`}
        >
          <IconSvg name={item.icon} />
          <span>{item.label}</span>
          {item.id === 'notifications' && item.hasPip && <div className="pip"></div>}
        </Link>
      ))}

      <div className="nav-spacer" />

      {/* Divider */}
      <div className="nav-divider" />

      {/* Bottom items */}
      {bottomItems.map((item) => (
        <Link
          key={item.id}
          to={item.path}
          onClick={() => setActiveTab(item.id)}
          className={`nav-item ${isActive(item.id) ? 'active' : ''}`}
        >
          <div style={{ position: 'relative' }}>
            <IconSvg name={item.icon} />
            {item.hasPip && <div className="pip"></div>}
          </div>
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
