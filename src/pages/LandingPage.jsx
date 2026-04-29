import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../components/common/Avatar';
import { Ico } from '../components/common/Icons';

// Accent configurations
const ACCENTS = {
  indigo: { main: '#3A329E', text: '#2A2379', mid: '#7E78D4', light: '#E5E2FB' },
  emerald: { main: '#0A5741', text: '#063326', mid: '#5BAF92', light: '#D4F0E5' },
  coral: { main: '#B33E1A', text: '#7A2E14', mid: '#DB7D5F', light: '#F5DED6' },
  midnight: { main: '#0F1840', text: '#040830', mid: '#5A68A6', light: '#D8DDF2' },
};

// ============ HERO HUB COMPONENT ============
function HeroHub() {
  const [phase, setPhase] = useState(0);
  
  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 2400),
      setTimeout(() => setPhase(4), 3200),
      setTimeout(() => setPhase(5), 4100),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const orbitAgents = [
    { kind: 'research', name: 'Research', x: -340, y: -180, role: 'analytical' },
    { kind: 'finance', name: 'Finance', x: 340, y: -160, role: 'numbers-first' },
    { kind: 'marketing', name: 'Marketing', x: -370, y: 60, role: 'narrative' },
    { kind: 'ops', name: 'Ops', x: 360, y: 80, role: 'executor' },
    { kind: 'design', name: 'Design', x: -240, y: 220, role: 'visual' },
    { kind: 'legal', name: 'Legal', x: 250, y: 230, role: 'cautious' },
  ];

  return (
    <div className="relative mt-16 grid place-items-center min-h-[560px]">
      {/* Animated halo */}
      <div 
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '820px',
          height: '820px',
          maxWidth: '100vw',
          maxHeight: '90vw',
          background: `
            radial-gradient(circle at center, rgba(58,50,158,0.05), transparent 60%),
            conic-gradient(from 0deg, rgba(58,50,158,0.08), rgba(126,120,212,0.12), rgba(58,50,158,0.06), rgba(126,120,212,0.10), rgba(58,50,158,0.08))
          `,
          filter: 'blur(1px)',
          animation: 'spin 40s linear infinite',
        }}
      />
      
      {/* Outer ring */}
      <div 
        className="absolute rounded-full"
        style={{
          width: '720px',
          height: '720px',
          border: '0.5px solid rgba(20,19,15,0.06)',
        }}
      />
      
      {/* Inner ring */}
      <div 
        className="absolute rounded-full"
        style={{
          width: '520px',
          height: '520px',
          border: '0.5px dashed rgba(58,50,158,0.22)',
        }}
      >
        {/* Ring ticks */}
        <div className="absolute -top-[4px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--t1)]" />
        <div className="absolute top-1/2 -left-[4px] -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--t1)]" />
        <div className="absolute top-1/2 -right-[4px] -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--t1)]" />
        <div className="absolute -bottom-[4px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--t1)]" />
      </div>

      {/* Orbiting agents */}
      {orbitAgents.map((agent, i) => (
        <div 
          key={i}
          className="absolute flex items-center gap-2 py-1.5 px-3 bg-[var(--surface)] rounded-full shadow-agent font-medium text-xs z-10"
          style={{ 
            transform: `translate(${agent.x}px, ${agent.y}px)`,
            border: '0.5px solid var(--border2)',
          }}
        >
          <Avatar kind={agent.kind} size="xs" />
          <span style={{ fontWeight: 500 }}>{agent.name}</span>
          <span className="mono text-[10.5px] text-[var(--t4)]">· {agent.role}</span>
        </div>
      ))}

      {/* Chat window */}
      <div 
        className="relative z-[3] w-[520px] max-w-[90vw] bg-[var(--surface)] rounded-[18px] overflow-hidden"
        style={{
          border: '0.5px solid var(--border2)',
          boxShadow: '0 1px 0 #fff inset, 0 30px 80px -20px rgba(20,19,15,0.25), 0 10px 30px -10px rgba(58,50,158,0.18)',
        }}
      >
        {/* Chat header */}
        <div 
          className="flex items-center justify-between px-4 py-3"
          style={{
            borderBottom: '0.5px solid var(--border)',
            background: 'linear-gradient(180deg, #fff, #fafaf7)',
          }}
        >
          <div className="flex items-center gap-2.5 font-medium text-[13.5px]">
            <div className="flex">
              <Avatar kind="finance" size="xs" className="border-2 border-[var(--surface)] -ml-0" />
              <Avatar kind="marketing" size="xs" className="border-2 border-[var(--surface)] -ml-1.5" />
              <Avatar kind="research" size="xs" className="border-2 border-[var(--surface)] -ml-1.5" />
            </div>
            <span>Q2 pricing launch</span>
          </div>
          <div className="flex gap-1.5">
            <span 
              className="mono text-[10.5px] px-1.5 py-0.5 rounded-[5px] bg-[var(--bg2)] text-[var(--t2)]"
              style={{ border: '0.5px solid var(--border)' }}
            >
              / command
            </span>
            <span 
              className="mono text-[10.5px] px-1.5 py-0.5 rounded-[5px] bg-[var(--bg2)] text-[var(--t2)]"
              style={{ border: '0.5px solid var(--border)' }}
            >
              ⌘K
            </span>
          </div>
        </div>

        {/* Chat body */}
        <div className="p-4 flex flex-col gap-3">
          {/* User message */}
          <div className="flex gap-2.5 items-start flex-row-reverse text-left">
            <Avatar kind="user" size="xs" text="P" />
            <div className="bubble b-you max-w-[82%]">
              Should we launch Q2 pricing next week? <span className="mn">@Finance</span> <span className="mn">@Marketing</span> <span className="mn">@Research</span>
            </div>
          </div>

          {/* Status chips */}
          {phase >= 1 && (
            <div className="flex gap-1.5 flex-wrap items-center mono text-[10.5px] text-[var(--t3)] pl-8">
              <div 
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[var(--surface)]"
                style={{ border: '0.5px solid var(--border)' }}
              >
                <Avatar kind="finance" size="xs" /> Finance
                {phase < 2 ? (
                  <div className="relative w-[18px] h-[3px] rounded-[3px] bg-[var(--bg3)] overflow-hidden">
                    <div className="absolute inset-0 w-2/5 bg-[var(--accent)] animate-slide" />
                  </div>
                ) : (
                  <span style={{ color: 'var(--teal-t)' }}>✓</span>
                )}
              </div>
              <div 
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[var(--surface)]"
                style={{ border: '0.5px solid var(--border)' }}
              >
                <Avatar kind="marketing" size="xs" /> Marketing
                {phase < 3 ? (
                  <div className="relative w-[18px] h-[3px] rounded-[3px] bg-[var(--bg3)] overflow-hidden">
                    <div className="absolute inset-0 w-2/5 bg-[var(--accent)] animate-slide" />
                  </div>
                ) : (
                  <span style={{ color: 'var(--teal-t)' }}>✓</span>
                )}
              </div>
              <div 
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[var(--surface)]"
                style={{ border: '0.5px solid var(--border)' }}
              >
                <Avatar kind="research" size="xs" /> Research
                {phase < 4 ? (
                  <div className="relative w-[18px] h-[3px] rounded-[3px] bg-[var(--bg3)] overflow-hidden">
                    <div className="absolute inset-0 w-2/5 bg-[var(--accent)] animate-slide" />
                  </div>
                ) : (
                  <span style={{ color: 'var(--teal-t)' }}>✓</span>
                )}
              </div>
            </div>
          )}

          {/* Agent responses */}
          {phase >= 2 && (
            <div className="flex gap-2.5 items-start max-w-[82%]">
              <Avatar kind="finance" size="xs" />
              <div className="flex-1">
                <div className="bubble b-t rounded-tl-[4px]">
                  <div className="agent-tag" style={{ color: 'var(--teal-t)' }}>Finance · 0.6s</div>
                  Margins support it — <b>+$1.2M ARR</b> if churn delta stays below 6%.
                </div>
              </div>
            </div>
          )}

          {phase >= 3 && (
            <div className="flex gap-2.5 items-start max-w-[82%]">
              <Avatar kind="marketing" size="xs" />
              <div className="flex-1">
                <div className="bubble b-c rounded-tl-[4px]">
                  <div className="agent-tag" style={{ color: 'var(--coral-t)' }}>Marketing · 0.9s</div>
                  Calendar works. Soft launch <b>May 12</b>, full push June 3.
                </div>
              </div>
            </div>
          )}

          {phase >= 4 && (
            <div className="flex gap-2.5 items-start max-w-[82%]">
              <Avatar kind="research" size="xs" />
              <div className="flex-1">
                <div className="bubble b-p rounded-tl-[4px]">
                  <div className="agent-tag" style={{ color: 'var(--purple-t)' }}>Research · 1.1s</div>
                  Competitors moved +14% YoY. You're <b>18% under market</b>.
                </div>
              </div>
            </div>
          )}

          {/* Synthesis */}
          {phase >= 5 && (
            <div 
              className="flex gap-2.5 p-3 rounded-[var(--r-md)] text-[13px] text-[var(--t2)] leading-relaxed max-w-[88%] mx-auto"
              style={{
                background: 'var(--bg2)',
                border: '0.5px dashed var(--border2)',
              }}
            >
              <div 
                className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-semibold flex-shrink-0 mt-0.5"
                style={{ background: 'var(--accent-l)', color: 'var(--accent)' }}
              >
                ✦
              </div>
              <div className="flex-1">
                <div 
                  className="mono text-[10px] uppercase tracking-wider mb-1"
                  style={{ color: 'var(--t4)' }}
                >
                  Synthesis
                </div>
                <div>
                  Ship it. Margins justify it, competitor pricing gives headroom, Q2 timing is optimal. <span className="mono text-[11px] text-[var(--t4)]">→ created task · routed to @Ops</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Composer */}
        <div 
          className="flex items-center gap-2 px-3 py-2.5 bg-white"
          style={{ borderTop: '0.5px solid var(--border)' }}
        >
          <span 
            className="mono text-[11px] px-1.5 py-0.5 rounded-[5px]"
            style={{ background: 'var(--bg2)', border: '0.5px solid var(--border)' }}
          >
            /
          </span>
          <span className="flex-1 text-[13px] text-[var(--t4)] text-left">Message your AI team…</span>
          <div 
            className="w-[30px] h-[30px] rounded-lg grid place-items-center text-white"
            style={{ background: 'var(--accent)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M13 6l6 6-6 6"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ NAVIGATION ============
function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const lastScrollY = React.useRef(0);

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 h-[62px] transition-transform duration-300 ease-out ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
      style={{
        background: 'color-mix(in oklab, var(--bg) 82%, transparent)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '0.5px solid var(--border)',
      }}
    >
      <div className="wrap h-full flex items-center justify-between">
        <div className="flex items-center gap-2.5 font-semibold text-base tracking-tight">
          <div 
            className="w-[26px] h-[26px] rounded-[7px] grid place-items-center text-white font-mono text-[13px] font-medium"
            style={{ 
              background: 'var(--accent)',
              boxShadow: '0 0 0 3px rgba(58,50,158,0.12)',
            }}
          >
            N
          </div>
          Nodeo
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex gap-8 text-sm text-[var(--t2)]">
          <a href="#product" className="hover:text-[var(--t1)] transition-colors">Product</a>
          <a href="#modes" className="hover:text-[var(--t1)] transition-colors">Modes</a>
          <a href="#how" className="hover:text-[var(--t1)] transition-colors">How it works</a>
          <a href="#faq" className="hover:text-[var(--t1)] transition-colors">FAQ</a>
        </div>

        {/* Desktop CTA */}
        <a 
          href="#waitlist"
          className="hidden lg:inline-flex items-center gap-2 bg-[var(--t1)] text-white px-4 py-2 rounded-full text-[13px] font-medium no-underline transition-colors hover:bg-black"
        >
          Get early access →
        </a>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden flex flex-col items-center justify-center w-10 h-10 gap-1.5 rounded-lg hover:bg-[var(--bg2)] transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-5 h-0.5 bg-[var(--t1)] transition-all duration-200 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-5 h-0.5 bg-[var(--t1)] transition-all duration-200 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-0.5 bg-[var(--t1)] transition-all duration-200 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden absolute top-[62px] left-0 right-0 bg-[var(--surface)] border-b border-[var(--border)] transition-all duration-200 ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        style={{
          background: 'color-mix(in oklab, var(--bg) 95%, transparent)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        }}
      >
        <div className="wrap py-4 flex flex-col gap-4">
          <a 
            href="#product" 
            className="text-[var(--t2)] hover:text-[var(--t1)] transition-colors py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Product
          </a>
          <a 
            href="#modes" 
            className="text-[var(--t2)] hover:text-[var(--t1)] transition-colors py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Modes
          </a>
          <a 
            href="#how" 
            className="text-[var(--t2)] hover:text-[var(--t1)] transition-colors py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            How it works
          </a>
          <a 
            href="#faq" 
            className="text-[var(--t2)] hover:text-[var(--t1)] transition-colors py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            FAQ
          </a>
          <a 
            href="#waitlist"
            className="inline-flex items-center justify-center gap-2 bg-[var(--t1)] text-white px-4 py-3 rounded-full text-[13px] font-medium no-underline transition-colors hover:bg-black mt-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get early access →
          </a>
        </div>
      </div>
    </nav>
  );
}

// ============ PROBLEM SECTION ============
function ProblemSection() {
  const tabs = [
    { name: 'ChatGPT', mark: 'G', color: '#10A37F' },
    { name: 'Claude', mark: 'C', color: '#D97757' },
    { name: 'Gemini', mark: '◆', color: '#4285F4' },
    { name: 'Perplexity', mark: 'P', color: '#20808D' },
    { name: 'Notion AI', mark: 'N', color: '#111' },
    { name: 'Midjourney', mark: 'M', color: '#222' },
    { name: 'v0', mark: 'v', color: '#555' },
  ];

  return (
    <section className="lp-problem-sect">
      {/* Grid overlay */}
      <div className="lp-grid-overlay" />

      <div className="lp-wrap relative z-10">
        {/* Header */}
        <div className="lp-sect-head mb-16" style={{textAlign: 'left', marginLeft: 0, marginRight: 'auto'}}>
          <div className="lp-sect-kicker" style={{background:'#ffffff0a', color:'#b4b4b8', border:'0.5px solid #ffffff1a'}}>01 · The problem</div>
          <h2>AI is everywhere.<br/><span className="serif">Intelligence is nowhere.</span></h2>
          <p>You're paying for 7 AI tools. Each forgets everything the moment you close the tab. This isn't an intelligence layer — it's chaos with an API.</p>
        </div>

        {/* Grid */}
        <div className="lp-problem-grid">
          {/* Chaos canvas */}
          <div className="lp-chaos-canvas">
            {tabs.map((t,i) => (
              <div key={i} className={`lp-chaos-tab t${i+1}`}>
                <div className="glyph" style={{background:t.color}}>{t.mark}</div>
                <span>{t.name}</span>
                <span className="x">×</span>
              </div>
            ))}
          </div>

          {/* Problem points */}
          <div className="lp-problem-points">
            {[
              {n:'01', label:'FRICTION', h:'Tab-switching tax', p:'23 minutes lost per context switch. Your workflow becomes the overhead.'},
              {n:'02', label:'AMNESIA', h:'Every chat is a blank page', p:'You re-explain your company, goals, and customers every single time. AI should remember.'},
              {n:'03', label:'SILOS', h:'No collaboration', p:'Your models can\'t talk to each other. You become the copy-paste router between them.'},
              {n:'04', label:'EXECUTION GAP', h:'Chat ≠ done', p:'Getting an answer isn\'t finishing the work. You still have to turn it into a task, a doc, a ship.'},
            ].map((pt,i) => (
              <div key={i} className="lp-problem-point">
                <div className="n">↻ {pt.n} · {pt.label}</div>
                <h3>{pt.h}</h3>
                <p>{pt.p}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Verdict */}
        <div className="lp-problem-verdict">
          AI isn't the problem. <b>The interface is.</b>
        </div>
      </div>
    </section>
  );
}

// ============ SOLUTION SECTION ============
function SolutionSection() {
  const pillars = [
    { g: '⇆', h: 'One unified chat', p: 'Every agent, every model, one thread. Tag @Finance, @Marketing, or anyone.', tag: 'LAYER 01' },
    { g: '◎', h: 'Multi-agent ops', p: 'Bring 2, 3, or 10 agents into one conversation. Watch them think in parallel.', tag: 'LAYER 02' },
    { g: '⊹', h: 'Commands + delegation', p: 'Type / to turn chat into tasks, docs, workflows. Work ships, not just answers.', tag: 'LAYER 03' },
    { g: '☲', h: 'Shared memory', p: 'Persistent context across personal and work. Agents never forget. You control access.', tag: 'LAYER 04' },
  ];

  return (
    <section style={{paddingTop:40, paddingBottom:100}}>
      <div className="lp-wrap">
        {/* Header */}
        <div className="lp-sect-head" style={{textAlign: 'center', marginLeft: 'auto', marginRight: 'auto'}}>
          <div className="lp-sect-kicker">02 · The hub</div>
          <h2>The operating system<br/>for your <span className="serif">AI team.</span></h2>
          <p>Nodeo is the communication layer between you and every AI agent you use. Four primitives, infinite composability.</p>
        </div>

        {/* Pillars */}
        <div className="lp-pillars">
          {pillars.map((pillar, i) => (
            <div key={i} className="lp-pillar">
              <div className="glyph">{pillar.g}</div>
              <div>
                <h4>{pillar.h}</h4>
                <p>{pillar.p}</p>
              </div>
              <div className="tag">{pillar.tag}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ FEATURE MOCK COMPONENTS ============
function UnifiedMock() {
  return (
    <div className="lp-mock">
      <div className="lp-mock-head">
        <div className="lp-mock-lights">
          <i/><i/><i/>
        </div>
        <span className="lp-mock-title">nodeo · unified inbox</span>
      </div>
      <div className="lp-unified">
        <div className="lp-unified-side">
          <h5>Channels</h5>
          <div className="lp-unified-item active"><Avatar kind="finance" size="xs" /> Q2 pricing</div>
          <div className="lp-unified-item"><Avatar kind="research" size="xs" /> Competitor scan</div>
          <div className="lp-unified-item"><Avatar kind="marketing" size="xs" /> Launch copy</div>
          <div className="lp-unified-item"><Avatar kind="hr" size="xs" /> Hiring plan</div>
          <h5 style={{marginTop:14}}>Agents</h5>
          <div className="lp-unified-item"><Avatar kind="finance" size="xs" /> Finance</div>
          <div className="lp-unified-item"><Avatar kind="marketing" size="xs" /> Marketing</div>
          <div className="lp-unified-item"><Avatar kind="research" size="xs" /> Research</div>
          <div className="lp-unified-item"><Avatar kind="ops" size="xs" /> Ops</div>
        </div>
        <div className="lp-unified-convo">
          <div className="lp-msg-row me"><Avatar kind="user" size="sm" /><div className="lp-bubble">Runway if we add 2 engineers?</div></div>
          <div className="lp-msg-row"><Avatar kind="finance" size="sm" /><div className="lp-bubble agent agent-teal"><div className="agent-tag">Finance</div>22 → 17 months at current burn.</div></div>
          <div className="lp-msg-row me"><Avatar kind="user" size="sm" /><div className="lp-bubble">Loop in <span className="mn">@Ops</span> on timeline.</div></div>
          <div className="lp-msg-row"><Avatar kind="ops" size="sm" /><div className="lp-bubble agent agent-blue"><div className="agent-tag">Ops</div>6-week ramp per hire. Draft JDs?</div></div>
        </div>
      </div>
    </div>
  );
}

function MultiMock() {
  return (
    <div className="lp-mock">
      <div className="lp-mock-head">
        <div className="lp-mock-lights"><i/><i/><i/></div>
        <span className="lp-mock-title">3 agents · 1 question</span>
      </div>
      <div className="lp-thread">
        <div className="lp-thread-question">Ship the onboarding redesign Monday?</div>
        <div className="lp-thread-row">
          <Avatar kind="research" size="sm"/>
          <div className="lp-resp coral">
            <div className="hd">Research<span className="state">● responding</span></div>
            Step 3 drop-off still 34%. Retest copy first.
          </div>
        </div>
        <div className="lp-thread-row">
          <Avatar kind="marketing" size="sm"/>
          <div className="lp-resp teal">
            <div className="hd">Marketing<span className="state">● thinking</span></div>
            <span className="lp-typing"><i/><i/><i/></span>
          </div>
        </div>
        <div className="lp-thread-row">
          <Avatar kind="ops" size="sm"/>
          <div className="lp-resp blue">
            <div className="hd">Ops<span className="state">queued</span></div>
            Holding until consensus…
          </div>
        </div>
      </div>
    </div>
  );
}

function CommandMock() {
  const items = [
    {g:'≡', t:'Summarize this thread', k:'⌘ ⏎'},
    {g:'✓', t:'Turn into a task', k:'/task'},
    {g:'→', t:'Send to @Research', k:'/send'},
    {g:'✎', t:'Draft as document', k:'/doc'},
    {g:'◎', t:'Add to workflow', k:'/flow'},
  ];
  return (
    <div className="lp-mock lp-cmd">
      <div className="lp-mock-head">
        <div className="lp-mock-lights"><i/><i/><i/></div>
        <span className="lp-mock-title">command palette</span>
      </div>
      <div className="lp-cmd-input-row">
        <span className="lp-cmd-slash">/</span>
        <span className="lp-cmd-q">summari</span>
        <span className="lp-cmd-caret"/>
      </div>
      <div className="lp-cmd-list">
        {items.map((it,i) => (
          <div key={i} className={`lp-cmd-item ${i===0?'sel':''}`}>
            <div className="glyph">{it.g}</div>
            <span>{it.t}</span>
            <span className="key">{it.k}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MemoryMock() {
  return (
    <div className="lp-mock lp-memory">
      <div className="lp-mem-grid">
        <div className="lp-mem-card locked">
          <div className="hd">🔒 Locked · Personal</div>
          <div className="item"><span>Location</span><span className="val">Austin, TX</span></div>
          <div className="item"><span>Family</span><span className="val">2 kids</span></div>
          <div className="item"><span>Style</span><span className="val">concise</span></div>
          <div className="item"><span>Allergies</span><span className="val">emoji</span></div>
        </div>
        <div className="lp-mem-card">
          <div className="hd">Work · Shared</div>
          <div className="item"><span>Company</span><span className="val">Acme · 42ppl</span></div>
          <div className="item"><span>Role</span><span className="val">CEO</span></div>
          <div className="item"><span>ICP</span><span className="val">PLG B2B</span></div>
          <div className="item"><span>Stage</span><span className="val">Series A</span></div>
        </div>
      </div>
      <div style={{marginTop:16, display:'flex', alignItems:'center', gap:8, fontSize:12, color:'var(--t3)', fontFamily:'var(--mono)'}}>
        <span style={{width:6, height:6, borderRadius:'50%', background:'var(--accent)'}}/> You control what each agent sees · Revoke anytime
      </div>
    </div>
  );
}

function TeamMock() {
  return (
    <div className="lp-mock lp-team">
      <div className="lp-team-group">
        <div className="gh">Work · 4 agents</div>
        <div className="lp-agent-row">
          <Avatar kind="finance"/>
          <div><div className="name">Finance</div><div className="role">conservative · GPT-4o</div></div>
          <div className="status"><span className="dot"/> active</div>
        </div>
        <div className="lp-agent-row">
          <Avatar kind="marketing"/>
          <div><div className="name">Marketing</div><div className="role">creative · Claude Opus</div></div>
          <div className="status"><span className="dot"/> 2 tasks</div>
        </div>
        <div className="lp-agent-row">
          <Avatar kind="research"/>
          <div><div className="name">Research</div><div className="role">analytical · Sonnet</div></div>
          <div className="status"><span className="dot" style={{background:'var(--dot-a)'}}/> thinking</div>
        </div>
      </div>
      <div className="lp-team-group">
        <div className="gh">Personal · 2 agents</div>
        <div className="lp-agent-row">
          <Avatar kind="hr"/>
          <div><div className="name">Health coach</div><div className="role">supportive · Gemini</div></div>
          <div className="status"><span className="dot" style={{background:'var(--t4)'}}/> idle</div>
        </div>
      </div>
    </div>
  );
}

// ============ FEATURES SECTION ============
function FeaturesSection() {
  const features = [
    { num: 'FEATURE 01', h: <>One chat.<br /><span className="serif">Every agent.</span></>, p: 'No more tab chaos. Tag any agent with @, switch context instantly, and work across personal and professional without friction.', bullets: ['Route by @mention — any agent, any model', 'Instant context switching, zero reload', 'Works across work and personal life'], mock: <UnifiedMock /> },
    { num: 'FEATURE 02', h: <>One question.<br /><span className="serif">Many minds.</span></>, p: 'Multi-agent threads let 2, 3, or 10 agents think together. Watch them reason in parallel, then see a synthesized answer.', bullets: ['Real-time collaboration between agents', 'Live "thinking / responding / executing" states', 'Auto-synthesized combined answer'], mock: <MultiMock /> },
    { num: 'FEATURE 03', h: <>Don't just chat.<br /><span className="serif">Ship work.</span></>, p: 'Type / to invoke any action. Turn any message into a task, a document, a workflow — routed to the right agent automatically.', bullets: ['/task, /doc, /flow — built in', 'Auto-detects action-worthy messages', 'Slack meets Notion, built for AI'], mock: <CommandMock /> },
    { num: 'FEATURE 04', h: <>A memory<br /><span className="serif">that's yours.</span></>, p: 'Separate personal and professional context, with per-agent permissions you control. Your AI team never forgets — and never oversteps.', bullets: ['Personal + work memory, cleanly separated', 'Per-agent permissions, auditable and revocable', 'Locked fields for sensitive data'], mock: <MemoryMock /> },
    { num: 'FEATURE 05', h: <>Your AI team,<br /><span className="serif">organized.</span></>, p: 'Group agents by project or life area. Assign tones and models. See activity across your whole team at a glance.', bullets: ['Group: Work / Personal / Health', 'Assign tone: analytical, creative, firm', 'Activity log across every agent'], mock: <TeamMock /> },
  ];

  return (
    <section style={{ paddingTop: 40, paddingBottom: 100, background: 'var(--bg)' }}>
      <div className="lp-wrap">
        <div className="lp-sect-head" style={{borderBottom: '0.5px solid var(--border)', paddingBottom: '60px', maxWidth: 'none'}}>
          <div className="lp-sect-kicker">03 · The product</div>
          <h2>Five primitives.<br/>Infinite <span className="serif">composability.</span></h2>
          <p>Every capability is designed around one idea: intelligence should feel like a team, not a toolbox.</p>
        </div>

        <div>
          {features.map((item, i) => (
            <div key={i} className={`lp-feature ${i === 0 ? 'first-feature' : ''} ${i%2 ? 'lp-feature-reverse' : ''}`}>
              {i%2 === 0 ? (
                <>
                  <div className="lp-feature-copy">
                    <div className="num">{item.num}</div>
                    <h3>{item.h}</h3>
                    <p>{item.p}</p>
                    <ul>{item.bullets.map((b,j) => <li key={j}>{Ico.check} <span>{b}</span></li>)}</ul>
                  </div>
                  <div className="lp-feature-mock">{item.mock}</div>
                </>
              ) : (
                <>
                  <div className="lp-feature-mock">{item.mock}</div>
                  <div className="lp-feature-copy">
                    <div className="num">{item.num}</div>
                    <h3>{item.h}</h3>
                    <p>{item.p}</p>
                    <ul>{item.bullets.map((b,j) => <li key={j}>{Ico.check} <span>{b}</span></li>)}</ul>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ MODES SECTION ============
function ModesSection() {
  const modes = [
    { id: 'discuss', glyph: '◎', name: 'Discuss', desc: 'Agents respond freely. Best for exploration.', preview: [{ a: 'finance', t: 'Timing is tight, but doable.' }, { a: 'marketing', t: 'I actually disagree — we need the runway.' }, { a: 'research', t: 'Data supports shipping. 68% intent score.' }] },
    { id: 'consensus', glyph: '⊙', name: 'Consensus', desc: 'Agents converge to one recommendation.', preview: [{ sum: true, t: 'All 3 agents recommend: Ship with staged rollout.' }] },
    { id: 'debate', glyph: '⇌', name: 'Debate', desc: 'Agents argue opposing sides. For strategy.', preview: [{ a: 'finance', t: 'FOR — margins and runway justify it.' }, { a: 'research', t: 'AGAINST — signal is weak. You\'re reading noise.' }, { a: 'finance', t: 'Counter: signal is weak because we haven\'t launched.' }] },
    { id: 'execute', glyph: '→', name: 'Execute', desc: 'Action only, no chatter. Ship mode.', preview: [{ a: 'ops', t: '✓ Draft created · docs/pricing-v2' }, { a: 'ops', t: '✓ Routed to @Marketing for review' }, { a: 'ops', t: '✓ Scheduled · May 12, 9:00 CT' }] },
  ];

  const [active, setActive] = useState(modes[0]);

  const getAvatarForAgent = (agent) => {
    const map = { finance: 'finance', marketing: 'marketing', research: 'research', ops: 'ops' };
    return map[agent] || 'user';
  };

  return (
    <section style={{background:'var(--bg2)', borderTop:'.5px solid var(--border)', borderBottom:'.5px solid var(--border)', padding: '80px 0'}}>
      <div className="lp-wrap">
        <div className="lp-sect-head">
          <div className="lp-sect-kicker">04 · Moat — conversation modes</div>
          <h2>Tell your AI team<br/><span className="serif">how</span> to think together.</h2>
          <p>Four modes. One toggle. Change how agents reason, collaborate, and ship — no new UI to learn.</p>
        </div>

        <div className="lp-modes-wrap">
          <div className="lp-mode-picker">
            {modes.map(m => (
              <button
                key={m.id}
                onClick={() => setActive(m)}
                className={`lp-mode-btn ${active.id===m.id?'active':''}`}
              >
                <div className="glyph">{m.glyph}</div>
                <div>
                  <h5>{m.name} mode</h5>
                  <p>{m.desc}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="lp-mode-mock">
            <div className="lp-mode-mock-head">
              <div className="lp-mock-lights"><i/><i/><i/></div>
              <span className="lp-mock-title">mode · {active.name}</span>
              <span style={{marginLeft:'auto', fontSize:10, color:'var(--t4)'}} className="mono">live</span>
            </div>
            <div className="lp-mode-thread">
              <div className="lp-thread-question">Should we ship the Q2 pricing update next week?</div>
              {active.preview.map((p, i) => (
                p.sum ? (
                  <div key={i} className="lp-synth">
                    <div className="lp-synth-ico">✦</div>
                    <div>
                      <div className="title">Consensus</div>
                      {p.t}
                    </div>
                  </div>
                ) : (
                  <div key={i} className="lp-thread-row">
                    <Avatar kind={getAvatarForAgent(p.a)} size="sm"/>
                    <div className={`lp-resp ${p.c || (p.a === 'finance' ? 'teal' : p.a === 'marketing' ? 'coral' : p.a === 'ops' ? 'blue' : 'purple')}`}>
                      <div className="hd">{p.a}</div>
                      {p.t}
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>

        <div className="lp-innov-grid">
          {[
            {g:'↻', h:'Agent turn system', p:'Queue-based responses. Prioritize "@Finance first" — no wall of text, ever.'},
            {g:'≡', h:'Synthesis layer', p:'Every multi-agent thread ends with one combined answer. No more cognitive overload.'},
            {g:'◔', h:'Transparency panel', p:'See active context, memory in use, and which agent is using what. Zero black box.'},
            {g:'✎', h:'Task extraction', p:'"Looks like a task — create?" Auto-detects actions from any conversation.'},
            {g:'✦', h:'Agent personalities', p:'Analytical, aggressive, conservative, creative. Give each agent a voice.'},
            {g:'⚡', h:'BYOK & BYOM', p:'Bring your own keys or models. OpenAI, Anthropic, Google, local — all welcome.'},
          ].map((inn, i) => (
            <div key={i} className="lp-innov">
              <div className="glyph">{inn.g}</div>
              <div><h4>{inn.h}</h4><p>{inn.p}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ COMPARE SECTION ============
function CompareSection() {
  return (
    <section style={{paddingTop:80, paddingBottom:80, background:'var(--bg)'}}>
      <div className="lp-wrap">
        <div className="lp-sect-head" style={{textAlign: 'center', marginLeft: 'auto', marginRight: 'auto'}}>
          <div className="lp-sect-kicker">05 · The shift</div>
          <h2>From AI tools<br/>to <span className="serif">AI teams.</span></h2>
          <p>This isn't a productivity tool. It's a communication layer for the intelligence economy.</p>
        </div>

        <div className="lp-compare-wrap">
          <div className="lp-compare-card old">
            <h4>The old way <span className="tag">Tabs</span></h4>
            <ul>
              {['7 subscriptions, 7 interfaces', 'Re-explain context every single chat', 'Copy-paste answers between tools manually', 'No history, no memory, no continuity', 'Chat output ≠ actual work shipped'].map((item, i) => (
                <li key={i}>{Ico.x}<span>{item}</span></li>
              ))}
            </ul>
          </div>
          <div className="lp-compare-card new">
            <h4>With Nodeo <span className="tag">Hub</span></h4>
            <ul>
              {['One chat, every agent — @mention to route', 'Persistent memory across all agents and time', 'Agents collaborate live in one thread', 'Conversation modes shape how they think together', '/ commands turn chat into tasks, docs, shipped work'].map((item, i) => (
                <li key={i}>{Ico.check}<span>{item}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ HOW IT WORKS ============
function HowItWorks() {
  const steps = [
    { n: 'I', h: 'Connect your models', p: 'Bring your own API keys or use ours. OpenAI, Anthropic, Google, local.', tag: '2 min' },
    { n: 'II', h: 'Create your agents', p: 'Pick templates or build from scratch. Assign roles, tones, and memory scope.', tag: '3 min' },
    { n: 'III', h: 'Start chatting', p: "Message like you would WhatsApp. Tag agents. Switch modes. That's it.", tag: 'instant' },
    { n: 'IV', h: 'Watch them ship', p: 'Agents collaborate, synthesize, and turn conversations into delivered work.', tag: 'ongoing' },
  ];

  return (
    <section style={{background:'var(--bg)', padding: '80px 0'}}>
      <div className="lp-wrap">
        <div className="lp-sect-head">
          <div className="lp-sect-kicker">06 · Onboarding</div>
          <h2>From zero to<br/>AI team in <span className="serif">five minutes.</span></h2>
          <p>No prompts to memorize. No configs to wrangle. Just talk.</p>
        </div>

        <div className="lp-steps">
          {steps.map((s,i) => (
            <div className="lp-step" key={i}>
              <div className="n">{s.n}</div>
              <div>
                <h4>{s.h}</h4>
                <p>{s.p}</p>
                <div className="tag">· {s.tag}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ QUOTES ============
function Quotes() {
  const quotes = [
    {q:"This feels like managing a team, not using tools. I keep forgetting it's AI on the other side.", a:{kind:'marketing', name:'Maya Chen', role:'Founder · Loop'}},
    {q:'I replaced five subscriptions in one afternoon. My AI team now has more continuity than my human one.', a:{kind:'ops', name:'Dev Raghavan', role:'Head of Ops · Northscope'}},
    {q:"Conversation modes are the feature I didn't know I needed. Debate mode has changed how we run strategy.", a:{kind:'research', name:'Priya Shah', role:'CEO · Segment Labs'}},
  ];

  return (
    <section style={{paddingTop:40, paddingBottom:80, background:'var(--bg)'}}>
      <div className="lp-wrap">
        <div className="lp-sect-head center">
          <div className="lp-sect-kicker">07 · Early voices</div>
          <h2>From the <span className="serif">private beta.</span></h2>
        </div>
        <div className="lp-quotes">
          {quotes.map((item, i) => (
            <div className="lp-quote" key={i}>
              <q>{item.q}</q>
              <div className="who">
                <Avatar kind={item.a.kind}/>
                <div className="info"><span className="name">{item.a.name}</span><span className="role">{item.a.role}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ FAQ ============
function FAQ() {
  const items = [
    {q:'How is Nodeo different from ChatGPT or Claude?', a:'Nodeo isn\'t a model — it\'s the layer on top of every model. You keep using GPT, Claude, Gemini, and any other provider, but they all live in one conversation with shared memory and routing.'},
    {q:'Do you store my data or train on it?', a:'No. Your conversations and memory stay yours. You can bring your own API keys (BYOK) so traffic never touches our servers at all.'},
    {q:'What models do you support?', a:'OpenAI, Anthropic, Google, Mistral, Meta Llama, and local models via Ollama. If you can hit it with an API, you can use it in Nodeo.'},
    {q:'Is there a team plan?', a:'Yes. Shared agents, shared memory, role-based access. Built for startups and ops teams that want a single source of AI truth.'},
    {q:'When does the beta open up?', a:'Rolling invites weekly. Waitlist members get lifetime founder pricing and priority access to new features like workflows.'},
  ];

  const [open, setOpen] = useState(0);

  return (
    <section style={{paddingTop:40, paddingBottom:100, background:'var(--bg)'}}>
      <div className="lp-wrap">
        <div className="lp-sect-head center">
          <div className="lp-sect-kicker">08 · Questions</div>
          <h2>Everything you're <span className="serif">wondering.</span></h2>
        </div>
        <div className="lp-faq">
          {items.map((it, i) => (
            <div key={i} className={`lp-faq-item ${open===i?'open':''}`} onClick={()=>setOpen(open===i?-1:i)}>
              <div className="lp-faq-q"><span>{it.q}</span><span className="plus">+</span></div>
              <div className="lp-faq-a">{it.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ MAIN LANDING PAGE ============
export default function LandingPage() {
  const [tweaks, setTweaks] = useState({ accent: 'indigo', headline: 'The AI hub. One chat.' });

  // Update CSS variables when accent changes
  useEffect(() => {
    const c = ACCENTS[tweaks.accent] || ACCENTS.indigo;
    document.documentElement.style.setProperty('--accent', c.main);
    document.documentElement.style.setProperty('--accent-text', c.text);
    document.documentElement.style.setProperty('--accent-m', c.mid);
    document.documentElement.style.setProperty('--accent-l', c.light);
  }, [tweaks.accent]);

  const headlineParts = tweaks.headline.split('. ');

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-10 overflow-hidden">
        {/* Aurora effect */}
        <div 
          className="absolute -top-[120px] left-1/2 -translate-x-1/2 w-[900px] h-[500px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(126,120,212,0.35), rgba(126,120,212,0) 60%)',
            filter: 'blur(40px)',
          }}
        />

        <div className="wrap relative z-10">
          <div className="hero-grid grid gap-10 items-center text-center">
            <div>
              {/* Eyebrow */}
              <div 
                className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full text-[11.5px] text-[var(--t2)] font-mono tracking-wide mb-5"
                style={{
                  background: 'var(--surface)',
                  border: '0.5px solid var(--border2)',
                }}
              >
                <span 
                  className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
                  style={{ 
                    background: 'var(--dot-g)',
                    boxShadow: '0 0 0 3px rgba(22,168,116,.15)',
                  }}
                />
                New · Private beta · 1,842 on waitlist
              </div>

              {/* Headline */}
              <h1 className="display text-[clamp(32px,7.5vw,104px)] leading-[0.94] tracking-tighter font-medium mx-auto max-w-[16ch] my-5 px-4">
                {headlineParts[0]}.<br />
                <span className="serif">{headlineParts[1] || 'One chat.'}</span>
              </h1>

              {/* Lede */}
              <p className="lede text-[16px] md:text-[19px] leading-relaxed text-[var(--t2)] max-w-[580px] mx-auto px-4">
                Nodeo is the communication layer for every AI agent you use. Work, personal, every model — one unified chat with shared memory and real collaboration.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-2.5 mt-8 flex-wrap justify-center px-4">
                <a
                  href="#waitlist"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[10px] text-[14.5px] font-medium text-white transition-all duration-150 active:translate-y-px hover:bg-[var(--accent-text)]"
                  style={{
                    background: 'var(--accent)',
                    boxShadow: '0 1px 0 #ffffff22 inset, 0 8px 24px -8px rgba(58,50,158,0.4)',
                  }}
                >
                  Claim early access →
                </a>
                <a
                  href="#product"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[10px] text-[14.5px] font-medium text-[var(--t1)] bg-[var(--surface)] transition-all duration-150 active:translate-y-px hover:bg-[var(--bg2)]"
                  style={{ border: '1px solid var(--border2)' }}
                >
                  See it in action
                </a>
              </div>

              {/* Meta */}
              <div className="flex gap-6 mt-5 text-[var(--t3)] mono text-[11.5px] justify-center flex-wrap">
                <span className="inline-flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--accent)' }}>
                    <path d="M5 12l5 5L20 7"/>
                  </svg>
                  Any model, any agent
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--accent)' }}>
                    <path d="M5 12l5 5L20 7"/>
                  </svg>
                  BYOK supported
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--accent)' }}>
                    <path d="M5 12l5 5L20 7"/>
                  </svg>
                  Private by default
                </span>
              </div>
            </div>

            <HeroHub />
          </div>

          {/* Logos */}
          <div className="mt-16 flex flex-col items-center gap-5">
            <div className="mono text-[11px] text-[var(--t4)] tracking-wider uppercase">
              Works with every model you already use
            </div>
            <div className="flex gap-9 flex-wrap justify-center items-center">
              {[
                { g: 'G', color: 'var(--t1)', name: 'OpenAI' },
                { g: 'C', color: '#D97757', name: 'Anthropic' },
                { g: '◆', color: '#4285F4', name: 'Google' },
                { g: 'M', color: '#FF6B35', name: 'Mistral' },
                { g: 'L', color: '#1877F2', name: 'Llama' },
                { g: 'O', color: '#111', name: 'Ollama' },
              ].map((logo, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-2 px-3.5 py-2 bg-[var(--surface)] rounded-full text-xs text-[var(--t2)] font-mono"
                  style={{ border: '0.5px solid var(--border)' }}
                >
                  <div 
                    className="w-4 h-4 rounded flex items-center justify-center text-[9px] text-white"
                    style={{ background: logo.color }}
                  >
                    {logo.g}
                  </div>
                  {logo.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProblemSection />

      <div id="product" />
      <SolutionSection />

      <FeaturesSection />

      <div id="modes" />
      <ModesSection />

      <CompareSection />

      <div id="how" />
      <HowItWorks />

      <Quotes />

      <div id="faq" />
      <FAQ />

      {/* Footer CTA */}
      <section 
        className="py-16 md:py-20 lg:py-[140px] px-4 sm:px-8 md:px-12 lg:px-[120px] text-center relative overflow-hidden"
        id="waitlist"
        style={{
          background: 'radial-gradient(ellipse at top, #1a1785 0%, #0F0E0B 60%)',
          borderTop: '0.5px solid #ffffff12',
        }}
      >
        {/* Grid overlay */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 20%, transparent 70%)',
          }}
        />

        <div className="relative z-10">
          <div 
            className="inline-flex items-center gap-2 mono text-[10.5px] uppercase tracking-wider px-2.5 py-1 rounded-full mb-5"
            style={{ 
              background: '#ffffff0a', 
              color: '#b4b4b8',
              border: '0.5px solid #ffffff1a',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--dot-g)]" />
            Private beta · rolling invites
          </div>
          
          <h2 className="text-[clamp(28px,6.5vw,96px)] leading-[0.95] tracking-tighter font-medium mb-4 max-w-[14ch] mx-auto text-white">
            Stop managing tools.<br />
            Start managing <span className="serif text-[var(--accent-m)]">intelligence.</span>
          </h2>

          <p className="text-[#b4b4b8] text-[15px] md:text-[17px] max-w-[520px] mx-auto mb-8 leading-relaxed px-4">
            Join the private beta. Lifetime founder pricing for the first 500. No credit card, no filler.
          </p>

          {/* Form */}
          <form
            className="max-w-[500px] mx-auto flex flex-col sm:flex-row gap-2 sm:gap-1.5 p-1.5 rounded-2xl sm:rounded-full"
            style={{
              background: '#ffffff0e',
              border: '0.5px solid #ffffff22',
              boxShadow: '0 0 0 3px rgba(126,120,212,0.08), 0 20px 60px -20px rgba(58,50,158,0.5)',
            }}
          >
            <input
              type="email"
              placeholder="you@company.com"
              className="flex-1 bg-transparent border-none outline-none text-white text-[14.5px] px-4 py-3 sm:py-2.5 min-w-0"
            />
            <button
              type="submit"
              className="px-5 py-3 sm:py-2.5 rounded-xl sm:rounded-full bg-white text-[var(--t1)] text-[14px] font-medium whitespace-nowrap"
            >
              Claim early access →
            </button>
          </form>

          {/* Perks */}
          <div className="flex gap-7 mt-5 justify-center flex-wrap mono text-[11px] text-[#7a7a7e] tracking-wide">
            <span className="inline-flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--accent-m)' }}>
                <path d="M5 12l5 5L20 7"/>
              </svg>
              Lifetime founder pricing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--accent-m)' }}>
                <path d="M5 12l5 5L20 7"/>
              </svg>
              BYOK ready
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--accent-m)' }}>
                <path d="M5 12l5 5L20 7"/>
              </svg>
              No credit card
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-14 text-[13px] text-[var(--t3)] bg-[var(--bg2)]" style={{ borderTop: '0.5px solid var(--border)' }}>
        <div className="wrap">
          <div className="flex justify-between gap-5 flex-wrap items-start">
            <div>
              <div className="flex items-center gap-2.5 font-semibold text-[var(--t1)] mb-2.5">
                <div 
                  className="w-[26px] h-[26px] rounded-[7px] grid place-items-center text-white font-mono text-[13px] font-medium"
                  style={{ background: 'var(--accent)' }}
                >
                  N
                </div>
                Nodeo
              </div>
              <div className="text-[12.5px] text-[var(--t3)] max-w-[240px] leading-relaxed">
                The AI communication layer.<br />
                From AI tools to AI teams.
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {[
                { title: 'Product', links: ['Features', 'Modes', 'Integrations', 'Pricing'] },
                { title: 'Company', links: ['Manifesto', 'Blog', 'Careers', 'Press'] },
                { title: 'Resources', links: ['Docs', 'Changelog', 'Security', 'Status'] },
                { title: 'Connect', links: ['X / Twitter', 'LinkedIn', 'Discord', 'hello@nodeo.chat'] },
              ].map((col, i) => (
                <div key={i}>
                  <h6 className="text-[10.5px] text-[var(--t4)] uppercase tracking-wider font-medium mb-2.5">
                    {col.title}
                  </h6>
                  {col.links.map((link, j) => (
                    <a 
                      key={j} 
                      href="#" 
                      className="block text-[13px] py-1 text-[var(--t2)] no-underline hover:text-[var(--t1)]"
                    >
                      {link}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div 
            className="mt-9 pt-5 flex justify-between flex-wrap gap-3 mono text-[11px] text-[var(--t4)]"
            style={{ borderTop: '0.5px solid var(--border)' }}
          >
            <span>© 2026 Nodeo Labs · Austin, TX</span>
            <span>From AI tools to AI teams.</span>
          </div>
        </div>
      </footer>

      {/* Demo app link */}
      <div className="fixed bottom-4 right-4 z-50">
        <Link 
          to="/app"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent)] text-white rounded-full text-sm font-medium shadow-lg hover:bg-[var(--accent-text)] transition-colors"
        >
          Open AgentChat Demo →
        </Link>
      </div>
    </div>
  );
}
