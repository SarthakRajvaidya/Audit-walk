import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#020617] text-slate-400 pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Subtle bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-blue-900/10 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          
          {/* Brand Diagnostic */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-8 group cursor-default">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-rose-600 rounded-xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(249,115,22,0.2)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
              </div>
              <span className="text-xl font-black text-white tracking-tighter uppercase">Audit-Walk</span>
            </div>
            <p className="text-xs leading-relaxed mb-8 font-medium tracking-wide">
              A digital public ledger initiative dedicated to bridging the transparency gap through verified civic auditing and real-time telemetry.
            </p>
            <div className="flex gap-4">
              {[1, 2].map((i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-slate-500 hover:text-orange-500 hover:border-orange-500/50 transition-all duration-300">
                  <div className="w-4 h-4 bg-current rounded-sm opacity-20"></div>
                </a>
              ))}
            </div>
          </div>
          
          {/* Platform HUD */}
          <div>
            <h4 className="font-black mb-8 uppercase text-[10px] tracking-[0.3em] text-white">Interface</h4>
            <ul className="space-y-4 text-xs font-bold tracking-widest uppercase">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Live Tracker</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Risk Awareness</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Diagnostic Methods</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Ward Registry</a></li>
            </ul>
          </div>
          
          {/* Policy Protocol */}
          <div>
            <h4 className="font-black mb-8 uppercase text-[10px] tracking-[0.3em] text-white">Protocol</h4>
            <ul className="space-y-4 text-xs font-bold tracking-widest uppercase text-slate-500">
              <li><a href="#" className="hover:text-white transition-colors">Data Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Verified Sourcing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">RTI Integration</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Open Source License</a></li>
            </ul>
          </div>
          
          {/* Direct Connection */}
          <div>
            <h4 className="font-black mb-8 uppercase text-[10px] tracking-[0.3em] text-white">System Access</h4>
            <ul className="space-y-4 text-xs font-bold tracking-widest uppercase">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Admin Console</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Media Resources</a></li>
              <li className="pt-4">
                <button className="w-full bg-white/5 hover:bg-orange-600 border border-white/10 hover:border-orange-500 text-white px-6 py-3 rounded-xl text-[10px] font-black tracking-[0.2em] transition-all shadow-xl">
                  Become a Civic Auditor
                </button>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Diagnostic Footer Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">
              System Live: 2026. Audit-Walk Distributed Public Ledger.
            </p>
          </div>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
            Built for Transparency and Accountability
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;