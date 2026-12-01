import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { KashLogo } from './KashLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-[#fbfbfd] border-t border-black/[0.06] py-16 text-[#6e6e73]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-12 border-b border-black/[0.06]">
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <KashLogo size="sm" />
            <p className="text-sm text-[#424245] max-w-sm leading-relaxed">
              After-work tech gigs built for fun by Kasthuri Rangan (Kash) — run free with zero ads and zero donations. Run{' '}
              <a href="#terminal" className="font-mono text-xs font-semibold text-[#0071e3] hover:underline">
                bio
              </a>{' '}
              in the shell if you&apos;re curious.
            </p>
          </div>

          {/* Explore */}
          <div className="md:col-span-2 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1d1d1f]">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#projects" className="hover:text-[#0071e3] transition-colors">
                  After-Work Builds
                </a>
              </li>
              <li>
                <a href="#causal-lab" className="hover:text-[#0071e3] transition-colors">
                  Causal Lab
                </a>
              </li>
              <li>
                <a href="#terminal" className="hover:text-[#0071e3] transition-colors">
                  Interactive Terminal
                </a>
              </li>
            </ul>
          </div>

          {/* Memorable Short URLs */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1d1d1f]">
              Short URLs
            </h4>
            <ul className="space-y-1.5 text-xs font-mono">
              <li><a href="/hukum2/" className="hover:text-[#0071e3] transition-colors">kash.sh/hukum2</a></li>
              <li><a href="/stocks/" className="hover:text-[#0071e3] transition-colors">kash.sh/stocks</a></li>
              <li><a href="/mortgage/" className="hover:text-[#0071e3] transition-colors">kash.sh/mortgage</a></li>
              <li><a href="/timer/" className="hover:text-[#0071e3] transition-colors">kash.sh/timer</a></li>
              <li><a href="/breaking-bats/" className="hover:text-[#0071e3] transition-colors">kash.sh/breaking-bats</a></li>
            </ul>
          </div>

          {/* Connect & Social */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1d1d1f]">
              Say Hello
            </h4>
            <div className="flex flex-wrap gap-2">
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-white border border-black/[0.08] text-[#1d1d1f] hover:border-[#0071e3]/40 hover:text-[#0071e3] shadow-xs transition-all"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#0071e3]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-white border border-black/[0.08] text-[#1d1d1f] hover:border-black/30 shadow-xs transition-all"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-white border border-black/[0.08] text-[#1d1d1f] hover:border-emerald-300 hover:text-emerald-700 shadow-xs transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-600" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#86868b]">
          <div>
            © {new Date().getFullYear()} Kash · <span className="font-semibold text-[#1d1d1f]">kash.sh</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="/llms.txt"
              target="_blank"
              className="text-[#6e6e73] hover:text-[#1d1d1f] font-mono transition-colors"
            >
              /llms.txt
            </a>

            <a
              href="/sitemap.xml"
              target="_blank"
              className="text-[#6e6e73] hover:text-[#1d1d1f] font-mono transition-colors"
            >
              /sitemap.xml
            </a>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#6e6e73] hover:text-[#0071e3] font-semibold transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
