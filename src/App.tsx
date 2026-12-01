import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectShowcase } from './components/ProjectShowcase';
import { CausalSimulator } from './components/CausalSimulator';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  useEffect(() => {
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        app: 'portfolio',
        eventType: 'page_view',
        path: '/',
        referrer: document.referrer || null
      })
    }).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-[#1d1d1f] font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />

      <main>
        <Hero />
        <ProjectShowcase />
        <CausalSimulator />
        <InteractiveTerminal />
      </main>

      <Footer />
    </div>
  );
};

export default App;
