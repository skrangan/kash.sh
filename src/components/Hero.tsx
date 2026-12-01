import React from 'react';
import { ChevronRight, Play, Terminal } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-20 pb-24 overflow-hidden bg-apple-mesh border-b border-black/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Subtle Playground Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-black/[0.07] text-xs text-[#6e6e73] font-mono shadow-xs mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>kash.sh · after-work tech gigs · built for fun</span>
        </div>

        {/* Clean Apple-Minimal Editorial Headline */}
        <div className="max-w-4xl">
          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#1d1d1f] leading-[1.12]">
            Hey, I&apos;m Kasthuri Rangan
            <sup className="ml-2 inline-flex items-center align-super text-[11px] sm:text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0071e3] border border-blue-200/80 tracking-normal -top-3 sm:-top-5 shadow-xs">
              *people call me Kash
            </sup>
            <span className="block apple-gradient-text mt-2 pb-2">
              I build things, test claims, and ship ideas.
            </span>
          </h1>

          <p className="mt-2 font-mono text-xs text-[#6e6e73]">
            *saves ten keystrokes and at least two coffee-cup spelling disasters.
          </p>

          <p className="mt-5 text-lg sm:text-xl text-[#424245] leading-relaxed max-w-2xl font-normal">
            You&apos;re browsing my after-work tech gigs — evening &amp; weekend builds shipped purely for fun as a hobby (free forever, zero ads, zero donations). Curious who&apos;s behind the keyboard? Type{' '}
            <a
              href="#terminal"
              className="font-mono text-sm font-semibold px-2 py-0.5 rounded-md bg-white border border-black/[0.08] text-[#0071e3] hover:border-[#0071e3]/40 transition-colors"
            >
              bio
            </a>{' '}
            in the shell below.
          </p>

          {/* Sleek Action Pills */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="/hukum2/"
              className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-sm transition-all shadow-sm hover:shadow-md flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Play HUKUM 2</span>
            </a>

            <a
              href="#projects"
              className="px-5 py-3 rounded-full bg-white hover:bg-[#f5f5f7] border border-black/[0.1] text-[#1d1d1f] font-semibold text-sm transition-all shadow-xs flex items-center gap-1.5 group"
            >
              <span>Explore Builds</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <a
              href="#terminal"
              className="px-2 py-2 text-[#0071e3] hover:underline font-medium text-sm flex items-center gap-1.5"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Open Shell →</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
