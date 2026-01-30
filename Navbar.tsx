import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onTrackClick: () => void;
  onHomeClick: () => void;
  onIntelligenceClick: () => void; // New
  onArchiveClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({onTrackClick, 
  onHomeClick, 
  onIntelligenceClick, 
  onArchiveClick}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

    return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'bg-[#020617]/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        
        {/* Logo - Cyber Branding */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={onHomeClick}>
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-rose-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.3)]">
            <span className="text-white font-black">A</span>
          </div>
          <span className="text-xl font-black text-white tracking-tighter uppercase">Audit-Walk</span>
        </div>

       {/* HUD Navigation Links */}
        <div className="hidden lg:flex items-center gap-10">
          <button onClick={onIntelligenceClick} className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-orange-400 transition-colors">Intelligence</button>
          <button onClick={onArchiveClick} className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-emerald-400 transition-colors">Archive</button>
          <button onClick={onTrackClick} className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors">Tracker</button>
        </div>

        {/* Action Button */}
        <button 
  onClick={onTrackClick} // Ensure this matches the prop name from App.tsx
  className="bg-orange-600 text-white px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-lg hover:bg-orange-500 transition-all"
>
  LIVE FEED
</button>
      </div>
    </nav>
  );
};
export default Navbar;