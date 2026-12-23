import React, { useState, useRef, useEffect } from 'react';
import { Terminal, CornerDownLeft, Copy, Check } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

export const InteractiveTerminal: React.FC = () => {
  const [input, setInput] = useState<string>('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-xs sm:text-sm">
          <p className="text-slate-900 font-semibold">
            👋 Welcome to <span className="text-brand-600 font-bold">kash.sh</span> interactive shell (v2.4.0)
          </p>
          <p className="text-slate-600">
            Type <span className="text-brand-600 font-bold font-mono">help</span> to view available commands, or click any chip below.
          </p>
        </div>
      )
    }
  ]);

  const [copied, setCopied] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (history.length > 1) {
      scrollToBottom();
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        app: 'portfolio',
        eventType: 'terminal_cmd',
        path: '/#terminal',
        meta: { cmd: trimmed }
      })
    }).catch(() => {});

    let outputNode: React.ReactNode = null;

    switch (trimmed) {
      case 'help':
        outputNode = (
          <div className="space-y-1.5 text-xs font-mono">
            <p className="text-slate-900 font-bold">Available Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-slate-700">
              <div><span className="text-brand-600 font-bold">bio</span> - Who is Kash?</div>
              <div><span className="text-brand-600 font-bold">projects</span> - After-work builds + short URLs</div>
              <div><span className="text-brand-600 font-bold">why</span> - Why these hobby gigs exist</div>
              <div><span className="text-brand-600 font-bold">robots</span> - Why there is a free human-only gate</div>
              <div><span className="text-brand-600 font-bold">stats</span> - Verified quantitative metrics</div>
              <div><span className="text-brand-600 font-bold">mcp</span> - Connect your AI agent (MCP + REST API)</div>
              <div><span className="text-brand-600 font-bold">hukum</span> - 3D Rajinikanth Jailer 2 game</div>
              <div><span className="text-brand-600 font-bold">causal</span> - A/B testing &amp; causal manifesto</div>
              <div><span className="text-brand-600 font-bold">skills</span> - Full technical &amp; analytics stack</div>
              <div><span className="text-brand-600 font-bold">rajini</span> - Super Star aura &amp; cinematic lore</div>
              <div><span className="text-brand-600 font-bold">contact</span> - Direct links &amp; email</div>
              <div><span className="text-brand-600 font-bold">clear</span> - Clear terminal history</div>
            </div>
          </div>
        );
        break;

      case 'bio':
        outputNode = (
          <div className="space-y-2 text-xs sm:text-sm text-[#424245] leading-relaxed font-sans">
            <p>
              <strong className="text-[#1d1d1f]">{PORTFOLIO_DATA.personal.fullName}</strong> ("Kash") is a Manager of Data Science &amp; Analytics at <strong>LatentView Analytics</strong> in Mountain View, CA, partnering with global tech and Fortune 500 enterprise clients including Google Payments and YouTube Partners.
            </p>
            <p>
              He is pursuing an MS in Analytics at Georgia Tech, holds an executive Data Science credential from IIM Calcutta, and specializes in observational causal inference, large-scale A/B testing, and full-stack WebGL/AI engineering.
            </p>
          </div>
        );
        break;

      case 'stats':
        outputNode = (
          <div className="space-y-2 font-mono text-xs">
            <p className="font-bold text-slate-900">VERIFIED METRIC LOGS:</p>
            {PORTFOLIO_DATA.stats.map((s, i) => (
              <div key={i} className="flex items-center justify-between border-b border-slate-200 py-1">
                <span className="text-slate-600">{s.label}:</span>
                <span className="font-bold text-brand-600">{s.value} ({s.detail})</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="space-y-2 font-mono text-xs">
            <p className="font-bold text-slate-900">AFTER-WORK BUILDS ({PORTFOLIO_DATA.projects.length} Total):</p>
            {PORTFOLIO_DATA.projects.map((p, i) => (
              <div key={i} className="p-2 rounded bg-slate-100 border border-slate-200">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900">{p.title}</span>
                  <span className="text-[11px] text-brand-600 font-semibold">{p.category}</span>
                </div>
                <p className="text-slate-600 text-[11px] mt-0.5">{p.tagline}</p>
                {p.shortUrl && (
                  <p className="text-emerald-700 text-[11px] mt-0.5 font-semibold">
                    Short URL: https://{p.shortUrl}
                  </p>
                )}
              </div>
            ))}
          </div>
        );
        break;

      case 'why':
        outputNode = (
          <div className="space-y-1.5 text-xs sm:text-sm text-[#424245] leading-relaxed font-sans">
            <p className="font-bold text-[#1d1d1f]">Why build all of this after work?</p>
            <p>Because staring at dashboards all week leaves an itch to ship weird, fun things cleanly — from Superstar 3D boss fights to Black-Scholes Greeks — purely as a hobby, with zero ads and zero pitch decks.</p>
          </div>
        );
        break;

      case 'robots':
        outputNode = (
          <div className="space-y-1.5 text-xs sm:text-sm text-[#424245] leading-relaxed font-sans">
            <p className="font-bold text-[#1d1d1f]">🤖 Why does signup exist if there are no ads or payments?</p>
            <p>Purely to thwart automated scrapers and keep the live compute (yfinance options math, PostgreSQL saves, calculators) reserved for real humans. Zero spam, zero monetization, zero donation nag boxes.</p>
          </div>
        );
        break;

      case 'mcp':
      case 'api':
        outputNode = (
          <div className="space-y-2 text-xs font-mono bg-slate-900 text-slate-100 p-3.5 rounded-xl border border-slate-700">
            <p className="font-bold text-cyan-300 text-sm">🤖 kash.sh Stock Analyzer — MCP &amp; REST API v1</p>
            <p>• MCP Endpoint: <span className="text-emerald-300">https://kash.sh/mcp</span> (Streamable HTTP, Bearer kash_live_...)</p>
            <p>• OpenAPI 3.1: <a href="/api/v1/openapi.json" target="_blank" rel="noreferrer" className="text-cyan-300 underline">https://kash.sh/api/v1/openapi.json</a></p>
            <p>• Tools: analyze_stock, stock_outlook, stock_earnings, options_expirations, options_summary, simulate_option, watchlist_scan</p>
            <p>• Issue a free key inside <a href="/stocks/" className="text-amber-300 underline">https://kash.sh/stocks/</a> → <b>API &amp; MCP</b>.</p>
          </div>
        );
        break;

      case 'coffee':
        outputNode = (
          <p className="text-xs font-mono text-emerald-700">
            ☕ Status: fueled. Zero ads, zero subscriptions, 100% after-hours curiosity.
          </p>
        );
        break;

      case 'journey':
        outputNode = (
          <div className="space-y-3 font-mono text-xs">
            <div>
              <p className="font-bold text-[#1d1d1f] mb-1">CAREER PROGRESSION:</p>
              {PORTFOLIO_DATA.experiences.map((exp, idx) => (
                <div key={idx} className="border-b border-black/[0.06] py-1.5">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-bold text-[#1d1d1f]">{exp.role} @ {exp.company}</span>
                    <span className="text-[#0071e3]">{exp.period}</span>
                  </div>
                  {exp.client && <div className="text-[#6e6e73] text-[11px]">{exp.client} · {exp.location}</div>}
                </div>
              ))}
            </div>
            <div>
              <p className="font-bold text-[#1d1d1f] mb-1">EDUCATION:</p>
              {PORTFOLIO_DATA.education.map((edu, idx) => (
                <div key={idx} className="py-0.5 text-[#424245]">
                  <span className="font-semibold text-[#1d1d1f]">{edu.degree}</span> — {edu.institution} ({edu.period})
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case 'hukum':
        outputNode = (
          <div className="space-y-2 text-xs font-mono bg-blue-50/70 p-3.5 rounded-xl border border-blue-200 text-[#1d1d1f]">
            <p className="font-bold text-[#0071e3] text-sm">🎯 HUKUM 2: Superstar Rajinikanth Edition (Jailer 2)</p>
            <p>• Engine: Custom articulated 3D Rajinikanth character (aviators, Aruval machete, Veshti/Safari outfits), CinemaScope letterbox director &amp; UnrealBloom.</p>
            <p>• Gameplay: 3-hit Aruval combos, Cigar Toss into explosive barrels [Q], Pollachi Coconut-Rickshaw-Fireworks chain [E], 360° Specs Flip [R], and Cameos [3].</p>
            <p>• Story: 5 Jailer 2 movie Acts — Seaside Shack, Mylapore Bazaar (Viji &amp; Vimal), Attappadi Bridge (Moorthy &amp; Dileep), Goa Villa (Narasimha &amp; Kantha), Dabolim Runway (Mathew, Chakri &amp; Bodhi Kalpak).</p>
            <p>• Live URL: <a href="/hukum2/" className="text-[#0071e3] underline font-bold">https://kash.sh/hukum2/</a></p>
          </div>
        );
        break;

      case 'causal':
        outputNode = (
          <div className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
            <p className="font-bold text-slate-900">Kash's Causal Dogma:</p>
            <blockquote className="border-l-4 border-brand-500 pl-3 italic text-slate-600">
              "Correlation is not causation, and post-launch metric increases are not incremental lift. If you don't have a clean randomized control or a synthetic counterfactual that survives placebo checks, you're just presenting luck."
            </blockquote>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="space-y-2 font-mono text-xs">
            <p className="font-bold text-slate-900">TECHNICAL STACK INVENTORY:</p>
            <p><span className="text-brand-600 font-semibold">Causal & Stats:</span> A/B Testing, PSM, Synthetic Controls, DiD, Multi-Touch Attribution</p>
            <p><span className="text-brand-600 font-semibold">Languages:</span> Python (NumPy, SciPy, Pandas), SQL, R, TypeScript, Bash</p>
            <p><span className="text-brand-600 font-semibold">Frontend & 3D:</span> React 18, Three.js, WebGL, Vite, Tailwind CSS</p>
            <p><span className="text-brand-600 font-semibold">Cloud & Big Data:</span> Google Cloud, BigQuery, Snowflake, Azure Databricks, PostgreSQL</p>
          </div>
        );
        break;

      case 'rajini':
        outputNode = (
          <div className="space-y-2 text-xs font-mono bg-amber-50 p-3 rounded-lg border border-amber-200 text-amber-950">
            <p className="font-bold text-amber-900 text-sm">⚡ "HUKUM... TIGER KA HUKUM!"</p>
            <p>Kash draws inspiration from Rajinikanth's legendary cinematic energy: unwavering confidence, high-octane focus, and delivering results with zero fluff.</p>
            <p className="italic text-amber-800">"Naan oru thadava sonna, nooru thadava sonna madhiri." (When I state a p-value once, it's as solid as saying it a hundred times.)</p>
          </div>
        );
        break;

      case 'contact':
        outputNode = (
          <div className="space-y-1.5 font-mono text-xs">
            <p className="font-bold text-slate-900">DIRECT REACH:</p>
            <p>Email: <a href="mailto:saiskrangan@gmail.com" className="text-brand-600 underline">saiskrangan@gmail.com</a></p>
            <p>GitHub: <a href="https://github.com/skrangan" target="_blank" rel="noreferrer" className="text-brand-600 underline">github.com/skrangan</a></p>
            <p>LinkedIn: <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noreferrer" className="text-brand-600 underline">kasthuri-rangan-sampath-kumar</a></p>
            <p>Location: Mountain View, CA 94043</p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        return;

      default:
        outputNode = (
          <p className="text-xs font-mono text-rose-600">
            command not found: {trimmed}. Type <span className="font-bold underline">help</span> for a list of available commands.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: cmd, output: outputNode }]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input);
    setInput('');
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="terminal" className="py-24 bg-[#f5f5f7] relative border-t border-black/[0.06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0071e3] mb-2 flex items-center justify-center gap-1.5">
            <Terminal className="w-3.5 h-3.5" />
            <span>Interactive Shell</span>
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1d1d1f] tracking-tight">
            Explore via Terminal.
          </h2>
          <p className="mt-2.5 text-[#6e6e73] text-sm sm:text-base">
            For engineers and curious visitors: run commands or tap quick shortcuts below.
          </p>
        </div>

        {/* macOS Terminal Window (Apple Light Theme) */}
        <div className="rounded-3xl border border-black/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.06)] overflow-hidden bg-white font-mono">

          {/* Window Header */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-[#f5f5f7] border-b border-black/[0.06]">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
              <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
            </div>
            <span className="text-xs font-semibold text-[#6e6e73]">kash@kash.sh — zsh</span>
            <div className="flex items-center gap-2">
              <button
                onClick={copyEmail}
                className="text-xs text-[#6e6e73] hover:text-[#1d1d1f] flex items-center gap-1 font-sans transition-colors"
                title="Copy Email"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline text-[11px]">{copied ? 'Copied!' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

          {/* Terminal Screen Body */}
          <div className="p-6 min-h-[320px] max-h-[460px] overflow-y-auto space-y-4 text-[#1d1d1f] bg-white">
            {history.map((item, index) => (
              <div key={index} className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-[#86868b]">
                  <span className="text-[#0071e3] font-bold">kash@kash.sh:~$</span>
                  <span className="text-[#1d1d1f] font-semibold">{item.command}</span>
                </div>
                <div className="pl-4 border-l-2 border-[#e5e5ea] py-1">
                  {item.output}
                </div>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Command Input Form */}
          <form onSubmit={onSubmit} className="flex items-center px-5 py-3.5 bg-[#fbfbfd] border-t border-black/[0.06]">
            <span className="text-[#0071e3] font-bold text-xs sm:text-sm mr-2 shrink-0">
              kash@kash.sh:~$
            </span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type help, bio, hukum, causal, stats, or rajini..."
              className="w-full bg-transparent text-[#1d1d1f] text-xs sm:text-sm focus:outline-none placeholder-[#86868b] font-mono"
            />
            <button
              type="submit"
              className="ml-2 p-2 rounded-full bg-[#0071e3] text-white hover:bg-[#0077ed] transition-colors shrink-0"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Quick Command Pills for Tap / Mobile */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-[#86868b] font-mono">Quick tap:</span>
          {['bio', 'mcp', 'projects', 'why', 'robots', 'hukum', 'causal', 'stats', 'contact', 'clear'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleCommand(cmd)}
              className="px-3 py-1 rounded-full text-xs font-mono bg-white hover:bg-blue-50 hover:text-[#0071e3] hover:border-blue-200 text-[#424245] border border-black/[0.08] transition-colors shadow-xs"
            >
              {cmd}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
