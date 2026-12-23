import React, { useEffect, useState } from 'react';
import {
  Github,
  Sparkles,
  Gamepad2,
  Bot,
  TrendingUp,
  Layers,
  FileText,
  ArrowUpRight,
  CheckCircle2,
  Play,
  Copy,
  Check,
  Link2
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface PublicStats {
  registeredUsers: number;
  totalPageViews: number;
  totalGameClears: number;
  topOperative: { display_name: string; total_aura_score: string | number } | null;
}

export const ProjectShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [publicStats, setPublicStats] = useState<PublicStats | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyShortUrl = (id: string, shortUrl: string) => {
    navigator.clipboard.writeText(`https://${shortUrl}`);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  useEffect(() => {
    fetch('/api/analytics/public-stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setPublicStats(d);
      })
      .catch(() => {});
  }, []);

  const categories = [
    { label: 'All Projects', value: 'All', icon: Sparkles },
    { label: '3D & Games', value: 'Games', icon: Gamepad2 },
    { label: 'AI & Governance', value: 'AI & Agents', icon: Bot },
    { label: 'Quant & Finance', value: 'Quant & Finance', icon: TrendingUp },
    { label: 'Platforms & Apps', value: 'Platforms', icon: Layers },
    { label: 'Empirical Research', value: 'Research', icon: FileText },
  ];

  const filteredProjects = activeCategory === 'All'
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter(p => p.category === activeCategory);

  const hukumProject = PORTFOLIO_DATA.projects.find(p => p.id === 'hukum2');

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'Games':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'AI & Agents':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Quant & Finance':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Platforms':
        return 'bg-blue-50 text-[#0071e3] border-blue-200';
      case 'Research':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <section id="projects" className="py-24 bg-[#fbfbfd] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#0071e3] mb-2">
              After-Work Tech Gigs · Built for Fun
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1d1d1f] tracking-tight">
              Things built after hours.
            </h2>
            <p className="mt-3 text-[#6e6e73] text-base sm:text-lg max-w-2xl leading-relaxed">
              Hobby projects coded after work — 3D WebGL games, options math, mortgage models, and tiny utilities. Free forever, zero ads, and easy <code className="font-mono text-xs sm:text-sm text-[#0071e3] bg-blue-50 px-1.5 py-0.5 rounded">kash.sh/&lt;build&gt;</code> links so you can jump straight back.
            </p>
          </div>

          <div className="mt-4 md:mt-0 flex items-center gap-2 text-xs text-[#6e6e73] font-mono bg-white px-3.5 py-1.5 rounded-full border border-black/[0.06] shadow-xs self-start">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>7 Hobby Builds</span>
          </div>
        </div>

        {/* Flagship Spotlight: Apple-Style Light Bento Card */}
        {hukumProject && (
          <div className="mb-14 rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-blue-50/90 via-white to-rose-50/70 border border-black/[0.07] shadow-[0_12px_40px_rgba(0,0,0,0.05)] relative overflow-hidden">
            {/* Subtle Ambient Pastel Orbs */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-br from-violet-200/40 to-amber-100/40 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-16 w-80 h-80 bg-gradient-to-tr from-blue-200/35 to-emerald-100/35 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-[#0071e3] via-violet-600 to-rose-500 text-white shadow-xs">
                    Jailer 2 3D
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-[#1d1d1f] border border-black/[0.08]">
                    Rajini 360° Specs Flip
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    {publicStats && publicStats.registeredUsers > 0
                      ? `${publicStats.registeredUsers} Registered Members`
                      : 'Live on kash.sh/hukum2'}
                  </span>
                  {publicStats?.topOperative && Number(publicStats.topOperative.total_aura_score) > 0 && (
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                      Top Score: {publicStats.topOperative.display_name} ({Number(publicStats.topOperative.total_aura_score).toLocaleString()})
                    </span>
                  )}
                </div>

                <h3 className="text-3xl sm:text-4xl font-extrabold text-[#1d1d1f] tracking-tight mb-2">
                  {hukumProject.title}
                </h3>
                <p className="text-[#0071e3] font-semibold text-base mb-4">
                  {hukumProject.subtitle} — {hukumProject.tagline}
                </p>

                <p className="text-[#424245] text-sm sm:text-base leading-relaxed mb-6">
                  {hukumProject.description}
                </p>

                <div className="space-y-2 mb-6">
                  {hukumProject.highlights.map((hl, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#424245]">
                      <CheckCircle2 className="w-4 h-4 text-[#0071e3] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-7">
                  {hukumProject.tags.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-full text-xs font-mono bg-white/80 text-[#424245] border border-black/[0.07]">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  {hukumProject.demoUrl && (
                    <a
                      href={hukumProject.demoUrl}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm bg-[#0071e3] hover:bg-[#0077ed] text-white shadow-sm hover:shadow-md transition-all"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>Play HUKUM 2 Now</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}

                  {hukumProject.shortUrl && (
                    <button
                      type="button"
                      onClick={() => copyShortUrl(hukumProject.id, hukumProject.shortUrl!)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-semibold bg-white hover:bg-blue-50 text-[#0071e3] border border-blue-200 shadow-xs transition-all"
                      title="Copy short link"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      <span>{hukumProject.shortUrl}</span>
                      {copiedId === hukumProject.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#86868b]" />
                      )}
                    </button>
                  )}

                  {hukumProject.githubUrl && (
                    <a
                      href={hukumProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm bg-white hover:bg-[#f5f5f7] text-[#1d1d1f] transition-all border border-black/[0.1] shadow-xs"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Clean Light-Mode macOS Window Preview */}
              <div className="lg:col-span-5 bg-white/95 rounded-2xl border border-black/[0.08] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.08)] backdrop-blur-md">
                <div className="flex items-center justify-between pb-3 border-b border-black/[0.06] mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
                  </div>
                  <span className="text-[11px] font-mono text-[#86868b]">hukum2 // kash.sh/hukum2</span>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-[#f5f5f7] border border-black/[0.04]">
                    <span className="text-[#86868b]"># 5 Jailer 2 Movie Acts:</span>
                    <p className="font-bold text-[#1d1d1f] mt-1">Seaside Shack → Mylapore Bazaar → Attappadi → Goa → Runway</p>
                    <p className="text-[11px] text-[#6e6e73] mt-0.5">Tiger Rajinikanth, Viji, Vimal, Moorthy, Dileep, Narasimha, Mathew &amp; Kalpak Dynasty</p>
                  </div>

                  <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100">
                    <span className="text-[#0071e3]"># Superstar Gameplay:</span>
                    <p className="font-bold text-[#1d1d1f] mt-1">Aruval 3-Hit Combo + Cigar Barrel Blasts</p>
                    <p className="text-[11px] text-[#424245] mt-0.5">360° Specs Flip [R], Pollachi Coconut-Rickshaw chain [E], Cameos [3] &amp; live Radar</p>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100">
                    <span className="text-emerald-700"># Shared kash.sh Account &amp; Cloud Sync:</span>
                    <p className="font-bold text-[#1d1d1f] mt-1">PostgreSQL + CinemaScope 3D</p>
                    <p className="text-[11px] text-[#424245] mt-0.5">One account unlocks HUKUM 2 saves, global leaderboard &amp; Stocks Analyzer</p>
                  </div>

                  <div className="pt-2 text-[11px] text-[#6e6e73] text-center italic font-sans">
                    "If you miss the shot, the causal lift is zero."
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Compact MCP & AI Agent Access Callout */}
        <div className="mb-10 rounded-2xl p-5 sm:p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 text-white border border-slate-700/80 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-cyan-300 font-semibold">
              <Bot className="w-3.5 h-3.5" />
              <span>AI Agent Ready · Streamable HTTP MCP + REST API v1</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold tracking-tight">
              Let your AI agent run Stock &amp; Options analysis directly.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Connect Claude, ChatGPT, Gemini, or Muse to <code className="font-mono text-cyan-300 bg-white/10 px-1.5 py-0.5 rounded">https://kash.sh/mcp</code> for live verdicts, earnings reactions, Path A Greeks/GEX, and options simulations. Free humans-only API keys available inside Stock Analyzer.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="/stocks/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition"
            >
              <span>Get Free API / MCP Key</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/api/v1/openapi.json"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition"
            >
              <span>OpenAPI 3.1</span>
            </a>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#1d1d1f] text-white shadow-sm'
                    : 'bg-white text-[#424245] hover:bg-[#f5f5f7] border border-black/[0.08]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-[#6e6e73]'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isRepoShortcut = project.demoUrl === '/novaguard' || project.demoUrl === '/crypto';
            const isExternalDemo = Boolean(project.demoUrl && (project.demoUrl.startsWith('http') || isRepoShortcut));
            const ctaLabel = project.id === 'hukum2' ? 'Play Live' : isRepoShortcut ? 'Open Repo' : 'Open Live';
            return (
              <div
                key={project.id}
                className="card-fun p-6 flex flex-col justify-between group"
              >
                <div>
                  {/* Card Header & Badges */}
                  <div className="flex items-start justify-between gap-2 mb-3.5">
                    <span className={`px-3 py-0.5 rounded-full text-xs font-semibold border ${getCategoryBadgeClass(project.category)}`}>
                      {project.category}
                    </span>
                    {project.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#f5f5f7] text-[#424245] border border-black/[0.05]">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-[#6e6e73] mt-0.5 mb-3">
                    {project.subtitle}
                  </p>

                  {/* Memorable Short URL Pill */}
                  {project.shortUrl && (
                    <div className="mb-3 flex items-center">
                      <button
                        type="button"
                        onClick={() => copyShortUrl(project.id, project.shortUrl!)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50/80 hover:bg-blue-100/80 border border-blue-200/80 text-[11px] font-mono font-semibold text-[#0071e3] transition-colors"
                        title="Copy short URL"
                      >
                        <Link2 className="w-3 h-3" />
                        <span>{project.shortUrl}</span>
                        {copiedId === project.id ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3 text-[#6e6e73]" />
                        )}
                      </button>
                    </div>
                  )}

                  <p className="text-sm text-[#424245] line-clamp-3 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Highlights bullet list */}
                  <div className="space-y-1.5 mb-4">
                    {project.highlights.slice(0, 2).map((hl, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#424245]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0071e3] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{hl}</span>
                      </div>
                    ))}
                  </div>

                  {/* Metrics Badge */}
                  {project.metrics && (
                    <div className="mb-4 px-3 py-2 rounded-xl bg-[#f5f5f7] text-xs font-mono text-[#1d1d1f] font-medium">
                      {project.metrics}
                    </div>
                  )}
                </div>

                {/* Footer: Tags & Links */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 4).map((tag, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#f5f5f7] text-[#424245]"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-[#86868b]">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3.5 border-t border-black/[0.06]">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#424245] hover:text-[#1d1d1f] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Codebase</span>
                      </a>
                    ) : (
                      <span className="text-xs text-[#86868b]">System</span>
                    )}

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        {...(isExternalDemo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071e3] hover:underline"
                      >
                        <span>{ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-[#86868b] font-mono">API / Engine</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
