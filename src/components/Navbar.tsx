import React from 'react';
import { Gamepad2 } from 'lucide-react';
import { KashLogo } from './KashLogo';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full apple-glass border-b border-black/[0.06] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Custom Colorful Brand Logo */}
        <a href="#hero" className="shrink-0">
          <KashLogo size="sm" />
        </a>

        {/* Clean Apple-Style Center Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#1d1d1f]/80">
          <a href="#projects" className="hover:text-[#0071e3] transition-colors">
            Projects
          </a>
          <a href="#causal-lab" className="hover:text-[#0071e3] transition-colors">
            Causal Lab
          </a>
          <a href="#terminal" className="hover:text-[#0071e3] transition-colors">
            Terminal
          </a>
        </nav>

        {/* Right Actions: Play HUKUM 2 + Quiet Say Hi */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="/hukum2/"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f5f5f7] hover:bg-blue-50 border border-black/[0.08] hover:border-blue-200 text-[#1d1d1f] hover:text-[#0071e3] text-xs font-semibold transition-all"
          >
            <Gamepad2 className="w-3.5 h-3.5 text-[#0071e3]" />
            <span>Play HUKUM 2</span>
          </a>

          <a
            href="#footer"
            className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-[#1d1d1f] hover:bg-[#0071e3] text-white text-xs font-medium transition-colors"
          >
            Say Hi
          </a>
        </div>
      </div>
    </header>
  );
};
