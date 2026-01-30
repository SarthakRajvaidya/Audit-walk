import React from 'react';

const Step: React.FC<{ number: string; title: string; desc: string; icon: React.ReactNode }> = ({ number, title, desc, icon }) => (
  <div className="group relative flex flex-col items-center text-center p-10 bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/5 hover:border-orange-500/30 transition-all duration-500 shadow-2xl">
    {/* Decorative corner accents */}
    <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white/10 group-hover:border-orange-500/50 transition-colors"></div>
    <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white/10 group-hover:border-orange-500/50 transition-colors"></div>

    <div className="relative mb-10">
      <div className="w-24 h-24 bg-gradient-to-br from-slate-800 to-slate-900 text-orange-500 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.3)] border border-white/5 group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <div className="absolute -top-3 -right-3 w-10 h-10 bg-orange-600 text-white rounded-xl flex items-center justify-center font-black text-sm border-4 border-[#020617] shadow-[0_0_15px_rgba(234,88,12,0.4)]">
        {number}
      </div>
    </div>
    <h3 className="text-xl font-black text-white mb-4 uppercase tracking-tighter">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-xs font-medium tracking-wide">{desc}</p>
  </div>
);

const HowItWorks: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-[#020617] relative overflow-hidden">
      {/* Background Cyber-Grid or Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <div className="text-orange-500 font-black text-[10px] uppercase tracking-[0.4em] mb-4">Operational Protocol</div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter uppercase">The Verification Engine</h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <Step 
            number="01" 
            title="Data Integration" 
            desc="Municipal authorities upload verified project estimates, timelines, and technical drawings to the public ledger."
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>}
          />
          <Step 
            number="02" 
            title="Citizen Audits" 
            desc="Citizens track progress in real-time. Anyone can upload site photos and report discrepancies through the diagnostic interface."
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>}
          />
          <Step 
            number="03" 
            title="Accountability" 
            desc="System-triggered alerts force departmental re-audits if citizen evidence contradicts official completion claims."
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>}
          />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;