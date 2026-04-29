import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const initialMessages = [
  { id: 1, type: 'sep', text: 'Today, 10 AM' },
  { 
    id: 2, 
    type: 'you', 
    text: 'I need a full Q3 campaign plan. <span class="mn">@MarketingAI</span> draft the strategy, <span class="mn">@FinanceBot</span> align the budget, <span class="mn">@LegalAdvisor</span> flag any compliance risks on the creative.',
    time: '10:14',
  },
  { id: 3, type: 'status', agents: [
    { kind: 'marketing', name: 'MarketingAI', status: 'done' },
    { kind: 'finance', name: 'FinanceBot', status: 'done' },
    { kind: 'legal', name: 'LegalAdvisor', status: 'done' },
  ]},
  {
    id: 4,
    type: 'agent',
    agent: 'marketing',
    agentName: 'MarketingAI',
    bubbleClass: 'b-c',
    textColor: 'var(--coral-t)',
    time: '10:14',
    provider: 'GPT-4o',
    outputs: 1,
    text: 'On it. Based on Q2 performance, I\'m recommending a three-phase approach — Awareness in Aug, Nurture in Sep, Convert in Oct. Primary channel: LinkedIn organic + paid. I\'ll need the budget envelope from <span class="mn">@FinanceBot</span> before I can finalize ad spend allocation.',
    hasCard: true,
    cardType: 'strategy',
  },
  {
    id: 5,
    type: 'agent',
    agent: 'finance',
    agentName: 'FinanceBot',
    bubbleClass: 'b-t',
    textColor: 'var(--teal-t)',
    time: '10:16',
    provider: 'Claude Opus',
    liveData: true,
    text: 'Budget locked: $42,000 total — 60% digital (split: $18k paid social, $7k search), 25% events, 15% content. ROI target 3.2× is achievable if we cap CAC at $180. Pinned the budget sheet to this thread.',
  },
  {
    id: 6,
    type: 'agent',
    agent: 'legal',
    agentName: 'LegalAdvisor',
    bubbleClass: 'b-b',
    textColor: 'var(--blue-t)',
    time: '10:17',
    text: 'Creative direction is clean. One flag: add a small disclaimer under the "3.2× ROI" headline — "average results, individual outcomes vary." That\'s standard FTC safe harbour language and avoids any scrutiny.',
  },
  { 
    id: 7, 
    type: 'you', 
    text: 'Great. Let\'s wrap this up with deliverables. <span class="mn">@MarketingAI</span> draft hero copy + an image. <span class="mn">@FinanceBot</span> give me the budget table. <span class="mn">@HealthCoach</span> ignore — this isn\'t your scope. Also need the launch checklist as a doc.',
    time: '2:42 PM',
  },
  {
    id: 8,
    type: 'agent',
    agent: 'marketing',
    agentName: 'MarketingAI',
    bubbleClass: 'b-c',
    textColor: 'var(--coral-t)',
    time: '2:42 PM',
    provider: 'GPT-4o',
    outputs: 2,
    text: 'Hero copy variants and a concept image to pair with them. The image is on-brand teal/coral, abstract.',
    hasCard: true,
    cardType: 'hero',
  },
  {
    id: 9,
    type: 'agent',
    agent: 'finance',
    agentName: 'FinanceBot',
    bubbleClass: 'b-t',
    textColor: 'var(--teal-t)',
    time: '2:43 PM',
    provider: 'Claude Opus',
    liveData: true,
    text: 'Pulled from Q3 budget sheet. Three-phase allocation, $42k total, with channel split.',
    hasTable: true,
  },
  {
    id: 10,
    type: 'agent',
    agent: 'marketing',
    agentName: 'MarketingAI',
    bubbleClass: 'b-c',
    textColor: 'var(--coral-t)',
    time: '2:44 PM',
    provider: 'GPT-4o',
    outputs: 2,
    text: 'Launch checklist as a PDF + the email sequence template as ready-to-paste HTML.',
    hasDoc: true,
    hasCode: true,
  },
  {
    id: 11,
    type: 'status',
    agents: [
      { kind: 'marketing', name: 'MarketingAI', status: 'done', text: 'All three agents aligned' },
    ],
    text: 'Budget $42k · launch Aug 1 · one copy edit on the ROI claim. Ready to export or hand off to the team.',
  },
  {
    id: 12,
    type: 'agent',
    agent: 'marketing',
    agentName: 'MarketingAI',
    bubbleClass: 'b-c',
    textColor: 'var(--coral-t)',
    time: '10:17',
    text: 'Brief is finalised with the FTC note applied. Want me to export it?',
    hasActions: true,
    actions: ['Export to Notion', 'Send to #growth-team', 'Create task', 'Share link'],
  },
  { 
    id: 13, 
    type: 'you', 
    text: 'Perfect. <span class="mn">@MarketingAI</span> one more thing — record a 15-sec voice memo of variant B for the team standup.',
    time: '2:46 PM',
  },
  {
    id: 14,
    type: 'agent',
    agent: 'marketing',
    agentName: 'MarketingAI',
    bubbleClass: 'b-c',
    textColor: 'var(--coral-t)',
    time: '2:46 PM',
    provider: 'ElevenLabs',
    text: 'Done. Reading variant B from @text-1 in a confident, conversational tone.',
    hasAudio: true,
  },
];

const agentChips = [
  { kind: 'finance', name: 'Finance', color: 'var(--teal-t)', dot: 'var(--dot-a)' },
  { kind: 'marketing', name: 'Marketing', color: 'var(--coral-t)', dot: 'var(--dot-g)' },
  { kind: 'research', name: 'Research', color: 'var(--purple-t)', dot: 'var(--dot-g)' },
  { kind: 'ops', name: 'Ops', color: 'var(--blue-t)', dot: 'var(--dot-gr)' },
];

const quickCommands = [
  '/summarize',
  '/task',
  '/schedule',
  '/delegate',
];

export default function ChatPage({ openContext }) {
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const attachRef = useRef(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (attachRef.current && !attachRef.current.contains(e.target)) {
        setShowAttachMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMsg = {
      id: Date.now(),
      type: 'you',
      text: inputValue,
      time: 'Just now',
    };

    setMessages(prev => [...prev.slice(0, -1), newMsg, { id: Date.now() + 1, type: 'typing', agent: 'finance', agentName: 'FinanceBot' }]);
    setInputValue('');

    // Simulate reply
    setTimeout(() => {
      setMessages(prev => [
        ...prev.slice(0, -1),
        {
          id: Date.now(),
          type: 'agent',
          agent: 'finance',
          agentName: 'Finance',
          bubbleClass: 'b-t',
          textColor: 'var(--teal-t)',
          time: 'Just now',
          text: 'Working on that analysis. Give me a moment to pull the latest numbers.',
        },
      ]);
    }, 1500);
  };

  return (
    <div className="page-chat">
      {/* Topbar */}
      <div className="topbar">
        {/* Avatar stack */}
        <div className="tb-avatar-stack">
          <div className="av av-p av-sm">MA</div>
          <div className="av av-t av-sm">FB</div>
          <div className="av av-b av-sm">LA</div>
        </div>

        {/* Info */}
        <div className="tb-info">
          <div className="tb-title">Q3 Campaign Brief</div>
          <div className="tb-sub">3 agents · 2 active now</div>
        </div>

        {/* Agent chips */}
        <div className="agent-chips">
          <div className="chip"><span className="chip-dot" style={{ background: '#7F77DD' }}></span>MarketingAI</div>
          <div className="chip"><span className="chip-dot" style={{ background: '#1D9E75' }}></span>FinanceBot</div>
          <div className="chip"><span className="chip-dot" style={{ background: '#378ADD' }}></span>LegalAdvisor</div>
          <div className="chip add">+ Add agent</div>
        </div>

        {/* Actions */}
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

      {/* Chat area */}
      <div className="chat">
        {messages.map((msg) => {
          if (msg.type === 'sep') {
            return (
              <div key={msg.id} className="day-sep">
                <span>{msg.text}</span>
              </div>
            );
          }

          if (msg.type === 'you') {
            return (
              <div key={msg.id} className="msg you">
                <div className="msg-body">
                  <div className="msg-lbl">You · {msg.time}</div>
                  <div className="bubble b-you" dangerouslySetInnerHTML={{ __html: msg.text }} />
                </div>
                <div className="msg-av av-you">P</div>
              </div>
            );
          }

          if (msg.type === 'status') {
            const isFinalSync = msg.id === 11; // The "All three agents aligned" message
            if (isFinalSync) {
              return (
                <div key={msg.id} className="synth">
                  <div className="synth-ico">✦</div>
                  <div>{msg.text}</div>
                </div>
              );
            }
            return (
              <div key={msg.id} className="synth">
                <div className="synth-ico">✓</div>
                <div className="synth-row mono">
                  {msg.agents.map((agent, i) => (
                    <div key={i} className="synth-chip">
                      <div className={`av av-xs av-${agent.kind === 'finance' ? 't' : agent.kind === 'marketing' ? 'c' : agent.kind === 'research' ? 'g' : agent.kind === 'legal' ? 'p' : 'p'}`}>
                        {agent.kind === 'finance' ? 'FB' : agent.kind === 'marketing' ? 'MA' : agent.kind === 'research' ? 'RD' : agent.kind === 'legal' ? 'LA' : 'A'}
                      </div>
                      {agent.name}
                      {agent.status === 'done' ? <span className="synth-check">✓</span> : (
                        <div className="synth-progress"><div className="synth-progress-bar" /></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          if (msg.type === 'agent') {
            const agentInitials = msg.agent === 'finance' ? 'FB' : msg.agent === 'marketing' ? 'MA' : msg.agent === 'legal' ? 'LA' : 'A';
            return (
              <div key={msg.id} className="msg">
                <div className={`msg-av av-${msg.agent === 'finance' ? 't' : msg.agent === 'marketing' ? 'c' : msg.agent === 'legal' ? 'p' : 'p'}`}>
                  {agentInitials}
                </div>
                <div className="msg-body">
                  <div className="msg-lbl" style={{ color: msg.textColor }}>
                    {msg.agentName} · {msg.time}{msg.provider && <> · {msg.provider}</>}{msg.outputs && <> · {msg.outputs} outputs</>}{msg.liveData && <> · live data</>}
                  </div>
                  <div className={`bubble ${msg.bubbleClass}`} dangerouslySetInnerHTML={{ __html: msg.text }} />
                  
                  {/* Strategy Card - agent-card-reply */}
                  {msg.hasCard && msg.cardType === 'strategy' && (
                    <div className="agent-card-reply">
                      <div className="acr-head">
                        <div className="av av-xs av-p">MA</div>
                        <span style={{ color: 'var(--purple-t)' }}>Q3 Campaign Strategy — Draft v1</span>
                        <span style={{ marginLeft: 'auto', color: 'var(--t4)' }}>10:14</span>
                      </div>
                      <div className="acr-body">
                        3-phase go-to-market: <strong>Awareness → Nurture → Convert</strong>. Primary channels: LinkedIn + email nurture. Target audience: VP/Director at B2B SaaS companies 50–500 employees.
                      </div>
                      <div className="acr-stats">
                        <div className="acr-stat"><div className="acr-stat-l">Target MQLs</div><div className="acr-stat-v">1,200</div></div>
                        <div className="acr-stat"><div className="acr-stat-l">Primary channel</div><div className="acr-stat-v">LinkedIn</div></div>
                        <div className="acr-stat"><div className="acr-stat-l">ROI target</div><div className="acr-stat-v">3.2×</div></div>
                      </div>
                      <div className="acr-foot">
                        <button className="acr-btn primary">Open full brief</button>
                        <button className="acr-btn">Send to #growth</button>
                        <button className="acr-btn">Create task</button>
                      </div>
                    </div>
                  )}

                  {/* Hero Copy Card - output-card */}
                  {msg.hasCard && msg.cardType === 'hero' && (
                    <>
                      {/* Hero copy output */}
                      <div className="output-card">
                        <div className="output-card-head">
                          <div className="output-card-icon" style={{ background: 'var(--purple-bg)', color: 'var(--purple-t)' }}>T</div>
                          <div className="output-card-title">Hero copy · 3 variants</div>
                          <span className="output-ref">@text-1</span>
                          <div style={{ marginLeft: 'auto', display: 'flex', gap: '5px' }}>
                            <button className="iact" style={{ fontSize: '11px' }}>Copy all</button>
                          </div>
                        </div>
                        <div className="output-card-body">
                          <div className="variant-row">
                            <div className="variant-lbl">A</div>
                            <div className="variant-txt"><strong>"3.2× ROI in your first quarter."</strong><br/><span style={{ color: 'var(--t3)' }}>Real numbers from teams already shipping with us.</span></div>
                          </div>
                          <div className="variant-row selected">
                            <div className="variant-lbl">B ★</div>
                            <div className="variant-txt"><strong>"The marketing stack your team won't quit."</strong><br/><span style={{ color: 'var(--t3)' }}>Built for B2B teams with revenue targets and tight runways.</span></div>
                          </div>
                          <div className="variant-row">
                            <div className="variant-lbl">C</div>
                            <div className="variant-txt"><strong>"Stop guessing. Start measuring."</strong><br/><span style={{ color: 'var(--t3)' }}>Attribution that actually answers "what worked?"</span></div>
                          </div>
                        </div>
                      </div>

                      {/* Hero concept image */}
                      <div className="output-card">
                        <div className="output-card-head">
                          <div className="output-card-icon" style={{ background: 'var(--purple-bg)', color: 'var(--purple-t)' }}>🖼</div>
                          <div className="output-card-title">Hero concept image</div>
                          <span className="output-ref">@image-1</span>
                          <div style={{ marginLeft: 'auto', display: 'flex', gap: '5px' }}>
                            <button className="iact" style={{ fontSize: '11px' }}>Variations</button>
                            <button className="iact" style={{ fontSize: '11px' }}>Download</button>
                          </div>
                        </div>
                        <div style={{ aspectRatio: '1.91/1', background: 'linear-gradient(135deg,#0A5741 0%,#D4F0E5 50%,#F5DED6 100%)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 60%,rgba(255,255,255,.4),transparent 50%),radial-gradient(circle at 70% 30%,rgba(126,120,212,.25),transparent 60%)' }}></div>
                          <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: '14px', color: '#14130F' }}>
                            <div style={{ width: '72px', height: '72px', borderRadius: '18px', background: 'rgba(20,19,15,.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 700, color: '#fff', letterSpacing: '-1px' }}>Q3</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                              <div style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '-.3px' }}>3.2× ROI</div>
                              <div style={{ fontSize: '10px', opacity: 0.75, letterSpacing: '.5px', textTransform: 'uppercase', fontWeight: 600 }}>Q3 GROWTH</div>
                            </div>
                          </div>
                        </div>
                        <div className="output-card-foot">
                          <span style={{ fontSize: '11px', color: 'var(--t3)', fontStyle: 'italic' }}>"abstract hero, teal-coral gradient, Q3 growth motif, B2B SaaS, 1.91:1"</span>
                          <span style={{ fontSize: '11px', color: 'var(--t3)', fontWeight: 500 }}>$0.04 · 2.3s</span>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Budget Table - output-card */}
                  {msg.hasTable && (
                    <>
                      <div className="output-card">
                        <div className="output-card-head">
                          <div className="output-card-icon" style={{ background: 'var(--teal-bg)', color: 'var(--teal-t)' }}>📊</div>
                          <div className="output-card-title">Q3 Campaign budget allocation</div>
                          <span className="output-ref">@table-1</span>
                          <div style={{ marginLeft: 'auto', display: 'flex', gap: '5px' }}>
                            <button className="iact" style={{ fontSize: '11px' }}>Export CSV</button>
                            <button className="iact" style={{ fontSize: '11px' }}>Open in Sheets</button>
                          </div>
                        </div>
                        <div style={{ overflowX: 'auto', background: 'var(--surface)' }}>
                          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px' }}>
                            <thead>
                              <tr style={{ background: 'var(--bg2)', textAlign: 'left' }}>
                                <th style={{ padding: '9px 14px', fontWeight: 600, color: 'var(--t2)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.4px', borderBottom: '1px solid var(--border)' }}>Phase</th>
                                <th style={{ padding: '9px 14px', fontWeight: 600, color: 'var(--t2)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.4px', borderBottom: '1px solid var(--border)' }}>Window</th>
                                <th style={{ padding: '9px 14px', fontWeight: 600, color: 'var(--t2)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.4px', borderBottom: '1px solid var(--border)' }}>Channel</th>
                                <th style={{ padding: '9px 14px', fontWeight: 600, color: 'var(--t2)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.4px', borderBottom: '1px solid var(--border)', textAlign: 'right' }}>Spend</th>
                                <th style={{ padding: '9px 14px', fontWeight: 600, color: 'var(--t2)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.4px', borderBottom: '1px solid var(--border)', textAlign: 'right' }}>Target CAC</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '10px 14px', color: 'var(--t1)', fontWeight: 500 }}>Awareness</td>
                                <td style={{ padding: '10px 14px', color: 'var(--t2)' }}>Aug 1–14</td>
                                <td style={{ padding: '10px 14px', color: 'var(--t2)' }}>LinkedIn organic + paid</td>
                                <td style={{ padding: '10px 14px', textAlign: 'right', color: 'var(--t1)', fontWeight: 600, fontFamily: 'var(--mono)', fontSize: '12px' }}>$14,000</td>
                                <td style={{ padding: '10px 14px', textAlign: 'right', color: 'var(--t2)', fontFamily: 'var(--mono)', fontSize: '12px' }}>—</td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '10px 14px', color: 'var(--t1)', fontWeight: 500 }}>Nurture</td>
                                <td style={{ padding: '10px 14px', color: 'var(--t2)' }}>Aug 15–Sep 15</td>
                                <td style={{ padding: '10px 14px', color: 'var(--t2)' }}>Email + retargeting</td>
                                <td style={{ padding: '10px 14px', textAlign: 'right', color: 'var(--t1)', fontWeight: 600, fontFamily: 'var(--mono)', fontSize: '12px' }}>$10,500</td>
                                <td style={{ padding: '10px 14px', textAlign: 'right', color: 'var(--t2)', fontFamily: 'var(--mono)', fontSize: '12px' }}>$340</td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '10px 14px', color: 'var(--t1)', fontWeight: 500 }}>Convert</td>
                                <td style={{ padding: '10px 14px', color: 'var(--t2)' }}>Sep 16–Oct 31</td>
                                <td style={{ padding: '10px 14px', color: 'var(--t2)' }}>Webinar + outreach</td>
                                <td style={{ padding: '10px 14px', textAlign: 'right', color: 'var(--t1)', fontWeight: 600, fontFamily: 'var(--mono)', fontSize: '12px' }}>$17,500</td>
                                <td style={{ padding: '10px 14px', textAlign: 'right', color: 'var(--t2)', fontFamily: 'var(--mono)', fontSize: '12px' }}>$280</td>
                              </tr>
                              <tr style={{ background: 'var(--bg2)' }}>
                                <td style={{ padding: '10px 14px', color: 'var(--t1)', fontWeight: 700 }}>Total</td>
                                <td style={{ padding: '10px 14px' }}></td>
                                <td style={{ padding: '10px 14px', color: 'var(--t2)', fontStyle: 'italic' }}>3-month campaign</td>
                                <td style={{ padding: '10px 14px', textAlign: 'right', color: 'var(--t1)', fontWeight: 700, fontFamily: 'var(--mono)', fontSize: '13px' }}>$42,000</td>
                                <td style={{ padding: '10px 14px', textAlign: 'right', color: 'var(--teal-t)', fontWeight: 600, fontFamily: 'var(--mono)', fontSize: '12px' }}>$305 avg</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="output-card-foot">
                          <span style={{ fontSize: '11px', color: 'var(--t3)' }}>Source: Q3-budget.xlsx · cached 12 min ago</span>
                          <span style={{ fontSize: '11px', color: 'var(--t3)', fontWeight: 500 }}>3.2× projected ROI on $42k spend</span>
                        </div>
                      </div>

                      {/* Chart output */}
                      <div className="output-card" style={{ marginTop: '8px' }}>
                        <div className="output-card-head">
                          <div className="output-card-icon" style={{ background: 'var(--teal-bg)', color: 'var(--teal-t)' }}>📈</div>
                          <div className="output-card-title">Spend distribution by phase</div>
                          <span className="output-ref">@chart-1</span>
                          <div style={{ marginLeft: 'auto', display: 'flex', gap: '5px' }}>
                            <button className="iact" style={{ fontSize: '11px' }}>View larger</button>
                            <button className="iact" style={{ fontSize: '11px' }}>Export PNG</button>
                          </div>
                        </div>
                        <div style={{ padding: '18px 20px', background: 'var(--surface)' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '11.5px' }}>
                                <span style={{ color: 'var(--t1)', fontWeight: 600 }}>Awareness</span>
                                <span style={{ color: 'var(--t2)', fontFamily: 'var(--mono)' }}>$14k · 33%</span>
                              </div>
                              <div style={{ height: '9px', background: 'var(--bg2)', borderRadius: 'var(--r-full)', overflow: 'hidden' }}>
                                <div style={{ height: '100%', width: '33%', background: 'linear-gradient(90deg,var(--teal-t),var(--teal-bg))', borderRadius: 'var(--r-full)' }}></div>
                              </div>
                            </div>
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '11.5px' }}>
                                <span style={{ color: 'var(--t1)', fontWeight: 600 }}>Nurture</span>
                                <span style={{ color: 'var(--t2)', fontFamily: 'var(--mono)' }}>$10.5k · 25%</span>
                              </div>
                              <div style={{ height: '9px', background: 'var(--bg2)', borderRadius: 'var(--r-full)', overflow: 'hidden' }}>
                                <div style={{ height: '100%', width: '25%', background: 'linear-gradient(90deg,var(--purple-t),var(--purple-bg))', borderRadius: 'var(--r-full)' }}></div>
                              </div>
                            </div>
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '11.5px' }}>
                                <span style={{ color: 'var(--t1)', fontWeight: 600 }}>Convert</span>
                                <span style={{ color: 'var(--t2)', fontFamily: 'var(--mono)' }}>$17.5k · 42%</span>
                              </div>
                              <div style={{ height: '9px', background: 'var(--bg2)', borderRadius: 'var(--r-full)', overflow: 'hidden' }}>
                                <div style={{ height: '100%', width: '42%', background: 'linear-gradient(90deg,var(--coral-t),var(--coral-bg))', borderRadius: 'var(--r-full)' }}></div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="output-card-foot">
                          <span style={{ fontSize: '11px', color: 'var(--t3)' }}>Convert phase weighted highest — converts cost more, return more</span>
                          <span style={{ fontSize: '11px', color: 'var(--t3)', fontWeight: 500 }}>From <span className="ref-chip">@table-1</span></span>
                        </div>
                      </div>
                    </>
                  )}

                  {/* PDF Document Card - output-card */}
                  {msg.hasDoc && (
                    <div className="output-card">
                      <div className="output-card-head">
                        <div className="output-card-icon" style={{ background: 'var(--coral-bg)', color: 'var(--coral-t)' }}>📄</div>
                        <div className="output-card-title">Q3-Campaign-Launch-Checklist.pdf</div>
                        <span className="output-ref">@doc-1</span>
                        <div style={{ marginLeft: 'auto', display: 'flex', gap: '5px' }}>
                          <button className="iact" style={{ fontSize: '11px' }}>Open</button>
                          <button className="iact" style={{ fontSize: '11px' }}>Download</button>
                        </div>
                      </div>
                      <div style={{ padding: '14px 18px', background: 'var(--surface)', display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                        <div style={{ width: '60px', height: '78px', background: 'linear-gradient(180deg,#fff,var(--bg2))', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)', display: 'flex', flexDirection: 'column', padding: '6px', flexShrink: 0, boxShadow: '0 1px 3px rgba(20,19,15,.06)' }}>
                          <div style={{ height: '2px', background: 'var(--t1)', marginBottom: '3px', borderRadius: '1px' }}></div>
                          <div style={{ height: '1.5px', background: 'var(--t3)', marginBottom: '2px', borderRadius: '1px', width: '80%' }}></div>
                          <div style={{ height: '1.5px', background: 'var(--t3)', marginBottom: '2px', borderRadius: '1px', width: '65%' }}></div>
                          <div style={{ height: '1.5px', background: 'var(--t3)', marginBottom: '2px', borderRadius: '1px', width: '75%' }}></div>
                          <div style={{ marginTop: 'auto', fontSize: '6px', fontWeight: 700, color: 'var(--coral-t)', textAlign: 'right' }}>PDF</div>
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--t1)', marginBottom: '4px' }}>Launch checklist · 24 items across 3 phases</div>
                          <div style={{ fontSize: '12px', color: 'var(--t2)', lineHeight: 1.55 }}>Pre-launch (8 items), launch week (10 items), post-launch tracking (6 items). Each item has owner + deadline.</div>
                          <div style={{ display: 'flex', gap: '8px', marginTop: '8px', fontSize: '11px', color: 'var(--t3)' }}>
                            <span>4 pages</span>
                            <span>·</span>
                            <span>187 KB</span>
                            <span>·</span>
                            <span>Generated just now</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Code Block - output-card */}
                  {msg.hasCode && (
                    <div className="output-card" style={{ marginTop: '8px' }}>
                      <div className="output-card-head">
                        <div className="output-card-icon" style={{ background: 'var(--t1)', color: '#fff' }}>&lt;/&gt;</div>
                        <div className="output-card-title">Email sequence · React component</div>
                        <span className="output-ref">@code-1</span>
                        <div style={{ marginLeft: 'auto', display: 'flex', gap: '5px' }}>
                          <button className="iact" style={{ fontSize: '11px' }}>Copy</button>
                          <button className="iact" style={{ fontSize: '11px' }}>Open in editor</button>
                        </div>
                      </div>
                      <div style={{ background: '#0F1115', color: '#E4E2D8', padding: '14px 18px', fontFamily: 'var(--mono)', fontSize: '11.5px', lineHeight: 1.7, overflowX: 'auto' }}>
                        <pre style={{ margin: 0 }}><span style={{ color: '#7E78D4' }}>export function</span> <span style={{ color: '#E4E2D8' }}>EmailSequence</span>() {'{'}
  <span style={{ color: '#7E78D4' }}>const</span> <span style={{ color: '#E4E2D8' }}>phases</span> = [
    {'{'} <span style={{ color: '#0A5741' }}>name</span>: <span style={{ color: '#6B4206' }}>'Awareness'</span>, <span style={{ color: '#0A5741' }}>days</span>: 14, <span style={{ color: '#0A5741' }}>touchpoints</span>: 3 {'}'},
    {'{'} <span style={{ color: '#0A5741' }}>name</span>: <span style={{ color: '#6B4206' }}>'Nurture'</span>,   <span style={{ color: '#0A5741' }}>days</span>: 30, <span style={{ color: '#0A5741' }}>touchpoints</span>: 5 {'}'},
    {'{'} <span style={{ color: '#0A5741' }}>name</span>: <span style={{ color: '#6B4206' }}>'Convert'</span>,   <span style={{ color: '#0A5741' }}>days</span>: 45, <span style={{ color: '#0A5741' }}>touchpoints</span>: 4 {'}'},
  ];
  <span style={{ color: '#7E78D4' }}>return</span> phases.<span style={{ color: '#E4E2D8' }}>map</span>(p =&gt; (
    &lt;<span style={{ color: '#7A2E14' }}>EmailDrip</span> <span style={{ color: '#0A5741' }}>key</span>={'{'}p.name{'}'} <span style={{ color: '#0A5741' }}>{'{'}...p{'}'}</span> /&gt;
  ));
{'}'}</pre>
                      </div>
                      <div className="output-card-foot">
                        <span style={{ fontSize: '11px', color: 'var(--t3)' }}>React + TypeScript · uses <span className="ref-chip">@table-1</span> for cadence values</span>
                        <span style={{ fontSize: '11px', color: 'var(--t3)', fontWeight: 500 }}>12 lines</span>
                      </div>
                    </div>
                  )}

                  {/* Audio/Voice Memo - output-card */}
                  {msg.hasAudio && (
                    <div className="output-card">
                      <div className="output-card-head">
                        <div className="output-card-icon" style={{ background: 'var(--purple-bg)', color: 'var(--purple-t)' }}>🎵</div>
                        <div className="output-card-title">Voice memo · variant B</div>
                        <span className="output-ref">@audio-1</span>
                        <div style={{ marginLeft: 'auto', display: 'flex', gap: '5px' }}>
                          <button className="iact" style={{ fontSize: '11px' }}>Send to Slack</button>
                          <button className="iact" style={{ fontSize: '11px' }}>Download</button>
                        </div>
                      </div>
                      <div style={{ padding: '14px 18px', background: 'var(--surface)', display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <button className="audio-play-btn">
                          <svg fill="currentColor" viewBox="0 0 24 24" width="14" height="14"><path d="M8 5v14l11-7z"/></svg>
                        </button>
                        <div style={{ flex: 1 }}>
                          <div className="waveform">
                            <span style={{ height: '25%' }}></span><span style={{ height: '48%' }}></span><span style={{ height: '65%' }}></span><span style={{ height: '82%' }}></span><span style={{ height: '55%' }}></span><span style={{ height: '38%' }}></span><span style={{ height: '72%' }}></span><span style={{ height: '90%' }}></span><span style={{ height: '60%' }}></span><span style={{ height: '42%' }}></span><span style={{ height: '78%' }}></span><span style={{ height: '55%' }}></span><span style={{ height: '88%' }}></span><span style={{ height: '68%' }}></span><span style={{ height: '35%' }}></span><span style={{ height: '50%' }}></span><span style={{ height: '75%' }}></span><span style={{ height: '62%' }}></span><span style={{ height: '48%' }}></span><span style={{ height: '80%' }}></span><span style={{ height: '55%' }}></span><span style={{ height: '30%' }}></span><span style={{ height: '65%' }}></span><span style={{ height: '88%' }}></span><span style={{ height: '72%' }}></span><span style={{ height: '45%' }}></span><span style={{ height: '60%' }}></span><span style={{ height: '38%' }}></span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px', fontSize: '11px', color: 'var(--t4)', fontFamily: 'var(--mono)', fontWeight: 500 }}>
                            <span>0:00</span>
                            <span>0:14</span>
                          </div>
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--t3)', fontWeight: 500, textAlign: 'right' }}>Voice<br/><strong style={{ color: 'var(--t1)' }}>Adam · UK male</strong></div>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons - inline-acts */}
                  {msg.hasActions && msg.actions && (
                    <div className="inline-acts">
                      {msg.actions.map((btn, i) => (
                        <button key={i} className="iact">{btn}</button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          }

          if (msg.type === 'typing') {
            return (
              <div key={msg.id} className="typing-row">
                <span style={{ color: msg.textColor || 'var(--teal-t)', fontWeight: 500 }}>{msg.agentName}</span>
                <span>is replying</span>
                <div className="tdots">
                  <span></span><span></span><span></span>
                </div>
              </div>
            );
          }

          return null;
        })}
        <div ref={chatEndRef} />
      </div>

      {/* Composer */}
      <div className="composer">
        {/* Quick commands */}
        <div className="cmd-row">
          {quickCommands.map((cmd, i) => (
            <button
              key={i}
              onClick={() => setInputValue(cmd + ' ')}
              className="cmd"
            >
              {cmd}
            </button>
          ))}
          <button className="cmd hi">@ Mention agent</button>
        </div>

        {/* Input */}
        <div className="input-wrap">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Message all agents, or @mention a specific one..."
          />
          
          {/* Attach button */}
          <div className="attach-wrap" ref={attachRef}>
            <button 
              onClick={() => setShowAttachMenu(!showAttachMenu)}
              className="ico-btn plus-attach-btn"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
              </svg>
            </button>
            
            {showAttachMenu && (
              <div className="attach-menu">
                {[
                  { icon: 'upload', title: 'Upload from computer', sub: 'Image, PDF, document...' },
                  { icon: 'cloud', title: 'From Google Drive', sub: 'Connected · 24 files' },
                  { icon: 'link', title: 'Add a link', sub: 'Webpage, YouTube...' },
                ].map((item, i) => (
                  <button
                    key={i}
                    className="attach-menu-item"
                  >
                    <div className="attach-menu-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        {item.icon === 'upload' && <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>}
                        {item.icon === 'cloud' && <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>}
                        {item.icon === 'link' && <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>}
                      </svg>
                    </div>
                    <div>
                      <div className="attach-menu-title">{item.title}</div>
                      <div className="attach-menu-sub">{item.sub}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Send button */}
          <button
            onClick={handleSend}
            className="send"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
