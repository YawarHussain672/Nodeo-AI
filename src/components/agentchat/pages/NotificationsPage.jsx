import React from 'react';
import { Link } from 'react-router-dom';

export default function NotificationsPage() {
  return (
    <div className="page-content">
      {/* Header */}
      <div className="page-head" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div>
          <div className="page-title">Notifications</div>
          <div className="page-sub">Agent updates, task completions, and things that need your attention.</div>
        </div>
        <button className="td-btn secondary" style={{ marginLeft: 'auto', fontSize: '13px' }}>
          Mark all read
        </button>
      </div>

      {/* Needs attention */}
      <div style={{ marginBottom: '8px', fontSize: '11px', fontWeight: 700, color: 'var(--t4)', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
        Needs attention · 2
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
        {/* Attention item 1 */}
        <div 
          style={{ 
            display: 'flex', 
            gap: '14px', 
            padding: '16px', 
            background: 'var(--purple-bg)', 
            border: '0.5px solid var(--accent-m)', 
            borderRadius: 'var(--r-lg)', 
            cursor: 'pointer' 
          }}
        >
          <div className="av av-p" style={{ width: '40px', height: '40px', flexShrink: 0 }}>MA</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13.5px', fontWeight: 600, marginBottom: '3px', color: 'var(--accent-text)' }}>
              Q3 Campaign Brief is ready for your approval
            </div>
            <div style={{ fontSize: '12.5px', color: 'var(--accent-text)', opacity: 0.75, lineHeight: 1.5 }}>
              MarketingAI, FinanceBot, and LegalAdvisor have all completed their parts. Brief includes strategy, $42k budget, and legal sign-off.
            </div>
            <div style={{ fontSize: '11px', color: 'var(--accent-m)', marginTop: '6px' }}>Today · 10:17 AM</div>
          </div>
          <div style={{ flexShrink: 0, display: 'flex', gap: '5px', alignSelf: 'flex-start', marginTop: '2px' }}>
            <button className="acr-btn primary" style={{ fontSize: '12px' }}>Review</button>
            <button className="acr-btn" style={{ fontSize: '12px' }}>Dismiss</button>
          </div>
        </div>

        {/* Attention item 2 */}
        <div 
          style={{ 
            display: 'flex', 
            gap: '14px', 
            padding: '16px', 
            background: 'var(--amber-bg)', 
            border: '0.5px solid #E8C06B', 
            borderRadius: 'var(--r-lg)', 
            cursor: 'pointer' 
          }}
        >
          <div className="av av-b" style={{ width: '40px', height: '40px', flexShrink: 0 }}>LA</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13.5px', fontWeight: 600, marginBottom: '3px', color: 'var(--amber-t)' }}>
              LegalAdvisor needs your input on vendor contract
            </div>
            <div style={{ fontSize: '12.5px', color: 'var(--amber-t)', opacity: 0.75, lineHeight: 1.5 }}>
              Clause 14.3 is ambiguous — two interpretations possible. LegalAdvisor flagged it and needs you to decide which applies before it can complete the review.
            </div>
            <div style={{ fontSize: '11px', color: 'var(--dot-a)', marginTop: '6px' }}>Today · 9:30 AM</div>
          </div>
          <div style={{ flexShrink: 0, display: 'flex', gap: '5px', alignSelf: 'flex-start', marginTop: '2px' }}>
            <button className="acr-btn" style={{ fontSize: '12px', background: 'var(--surface)' }}>Open chat</button>
            <button className="acr-btn" style={{ fontSize: '12px' }}>Dismiss</button>
          </div>
        </div>
      </div>

      {/* Recent */}
      <div style={{ marginBottom: '8px', fontSize: '11px', fontWeight: 700, color: 'var(--t4)', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
        Recent · today
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {/* Recent item 1 */}
        <Link to="/app/agent-chat-hc" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div 
            style={{ 
              display: 'flex', 
              gap: '12px', 
              padding: '14px 16px', 
              background: 'var(--surface)', 
              border: '1px solid var(--border)', 
              borderRadius: 'var(--r-lg)', 
              cursor: 'pointer',
              boxShadow: '0 1px 2px rgba(20,19,15,0.04)'
            }}
          >
            <div className="av av-c" style={{ width: '36px', height: '36px', flexShrink: 0, fontSize: '12px' }}>HC</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '2px' }}>HealthCoach: Weekly summary ready</div>
              <div style={{ fontSize: '12px', color: 'var(--t3)', lineHeight: 1.5 }}>Sleep improved to 7h 4m. Deep sleep back to 22%. Full report attached.</div>
              <div style={{ fontSize: '11px', color: 'var(--t4)', marginTop: '4px' }}>8:01 AM</div>
            </div>
          </div>
        </Link>

        {/* Recent item 2 */}
        <Link to="/app/agent-chat-fb" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div 
            style={{ 
              display: 'flex', 
              gap: '12px', 
              padding: '14px 16px', 
              background: 'var(--surface)', 
              border: '1px solid var(--border)', 
              borderRadius: 'var(--r-lg)', 
              cursor: 'pointer',
              boxShadow: '0 1px 2px rgba(20,19,15,0.04)'
            }}
          >
            <div className="av av-t" style={{ width: '36px', height: '36px', flexShrink: 0, fontSize: '12px' }}>FB</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '2px' }}>FinanceBot: Q2 analysis complete</div>
              <div style={{ fontSize: '12px', color: 'var(--t3)', lineHeight: 1.5 }}>Two channels underperformed. Twitter/X recommended to cut for Q3. Model attached.</div>
              <div style={{ fontSize: '11px', color: 'var(--t4)', marginTop: '4px' }}>9:46 AM</div>
            </div>
          </div>
        </Link>

        {/* Recent item 3 */}
        <div 
          style={{ 
            display: 'flex', 
            gap: '12px', 
            padding: '14px 16px', 
            background: 'var(--surface)', 
            border: '1px solid var(--border)', 
            borderRadius: 'var(--r-lg)', 
            cursor: 'pointer',
            boxShadow: '0 1px 2px rgba(20,19,15,0.04)'
          }}
        >
          <div className="av av-pk" style={{ width: '36px', height: '36px', flexShrink: 0, fontSize: '12px' }}>TR</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '2px' }}>TravelPlanner: Tokyo itinerary saved</div>
            <div style={{ fontSize: '12px', color: 'var(--t3)', lineHeight: 1.5 }}>Oct 12–20 · 3 hotels shortlisted · flights found.</div>
            <div style={{ fontSize: '11px', color: 'var(--t4)', marginTop: '4px' }}>Yesterday</div>
          </div>
        </div>
      </div>
    </div>
  );
}
