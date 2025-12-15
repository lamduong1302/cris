import React, { useState } from 'react';
import { Tab } from './types';
import NarrativeView from './components/NarrativeView';
import ArtStudio from './components/ArtStudio';
import TechSpecs from './components/TechSpecs';
import { BookOpen, Palette, Terminal, LayoutDashboard, Flame } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.NARRATIVE:
        return <NarrativeView />;
      case Tab.ART_STUDIO:
        return <ArtStudio />;
      case Tab.TECH_SPECS:
        return <TechSpecs />;
      case Tab.DASHBOARD:
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-lumina-dark text-white flex flex-col overflow-hidden bg-[url('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-blend-multiply">
      {/* Top Navigation Bar */}
      <header className="h-16 border-b border-white/10 backdrop-blur-md bg-lumina-dark/80 flex items-center px-6 justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-lumina-gold shadow-[0_0_15px_#FFD700] flex items-center justify-center">
             <Flame className="text-orange-600 w-5 h-5 fill-current" />
          </div>
          <h1 className="text-xl font-display font-bold tracking-wider text-white">
            LUMINA <span className="text-lumina-cyan font-sans text-xs font-normal opacity-70">| Project Hub</span>
          </h1>
        </div>
        
        <nav className="flex gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
          <NavButton 
            active={activeTab === Tab.DASHBOARD} 
            onClick={() => setActiveTab(Tab.DASHBOARD)} 
            icon={<LayoutDashboard size={16} />} 
            label="Overview" 
          />
          <NavButton 
            active={activeTab === Tab.NARRATIVE} 
            onClick={() => setActiveTab(Tab.NARRATIVE)} 
            icon={<BookOpen size={16} />} 
            label="Narrative" 
          />
          <NavButton 
            active={activeTab === Tab.ART_STUDIO} 
            onClick={() => setActiveTab(Tab.ART_STUDIO)} 
            icon={<Palette size={16} />} 
            label="Art Studio" 
          />
          <NavButton 
            active={activeTab === Tab.TECH_SPECS} 
            onClick={() => setActiveTab(Tab.TECH_SPECS)} 
            icon={<Terminal size={16} />} 
            label="Tech Specs" 
          />
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-6 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-lumina-dark/90 pointer-events-none" />
        <div className="relative z-0 h-full max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
      active 
        ? 'bg-lumina-gold text-black shadow-[0_0_10px_rgba(255,215,0,0.3)]' 
        : 'text-gray-400 hover:text-white hover:bg-white/10'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const Dashboard: React.FC<{ setActiveTab: (t: Tab) => void }> = ({ setActiveTab }) => {
  return (
    <div className="h-full flex flex-col justify-center items-center space-y-12 animate-fade-in">
      <div className="text-center space-y-4 max-w-2xl">
        <h2 className="text-5xl md:text-7xl font-display text-transparent bg-clip-text bg-gradient-to-b from-lumina-light to-lumina-cyan drop-shadow-[0_0_10px_rgba(165,242,243,0.5)]">
          The Forgotten Shelf
        </h2>
        <p className="text-xl text-gray-300 font-light">
          "The light has faded, but the memory remains."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <DashboardCard 
          title="Narrative Design" 
          desc="Explore the 4 Acts and backstory of the Freeze."
          icon={<BookOpen className="w-8 h-8 text-lumina-gold" />}
          onClick={() => setActiveTab(Tab.NARRATIVE)}
        />
        <DashboardCard 
          title="Art Bible & GenAI" 
          desc="View color palettes and generate concept art."
          icon={<Palette className="w-8 h-8 text-lumina-cyan" />}
          onClick={() => setActiveTab(Tab.ART_STUDIO)}
        />
        <DashboardCard 
          title="Technical Logic" 
          desc="C# Scripts, melting mechanics, and shader data."
          icon={<Terminal className="w-8 h-8 text-lumina-orange" />}
          onClick={() => setActiveTab(Tab.TECH_SPECS)}
        />
      </div>

      <div className="absolute bottom-6 right-6 text-right opacity-50">
        <p className="text-xs uppercase tracking-widest text-lumina-gold">Project Status</p>
        <p className="text-sm font-bold">GDD Version 1.0 (Final Draft)</p>
      </div>
    </div>
  );
};

const DashboardCard: React.FC<{ title: string; desc: string; icon: React.ReactNode; onClick: () => void }> = ({ title, desc, icon, onClick }) => (
  <button 
    onClick={onClick}
    className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-lumina-gold/50 p-6 rounded-xl text-left transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.5)] backdrop-blur-sm"
  >
    <div className="mb-4 p-3 bg-black/30 rounded-lg w-fit group-hover:bg-lumina-gold/20 transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-2 font-display">{title}</h3>
    <p className="text-gray-400 text-sm group-hover:text-gray-200 transition-colors">{desc}</p>
  </button>
);

export default App;