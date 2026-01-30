import React from 'react';

interface HeroProps {
  stats: { total: number; flagged: number; delayed: number };
  onTrackClick: () => void;
  onUploadClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ stats, onTrackClick, onUploadClick }) => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 bg-[#020617] overflow-hidden">
      {/* 1. Animated AI-Vibe Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-orange-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="text-left">
          {/* Neon Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-[10px] font-black tracking-[0.3em] uppercase mb-8 shadow-[0_0_15px_rgba(249,115,22,0.1)]">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping"></span>
            AI-Powered Public Ledger 
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            The Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-500">Wall</span> <br/> 
            Against Inefficiency.
          </h1>

          <p className="text-slate-400 text-lg mb-10 max-w-xl leading-relaxed">
            Audit-Walk bridges the transparency gap using crowdsourced verification and real-time mapping. 
            Don't just watch your city—verify it. 
          </p>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={onTrackClick}
              className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-[0_10px_20px_rgba(234,88,12,0.3)] hover:scale-105"
            >
              Monitor {stats.total} Active Works
            </button>
            <button 
              onClick={onUploadClick}
              className="bg-slate-800/50 hover:bg-slate-800 text-white border border-slate-700 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all"
            >
              Upload Site Audit 
            </button>
          </div>
        </div>

        {/* 2. AI Image / Graphic Section */}
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-blue-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <div className="relative bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden aspect-square lg:aspect-video shadow-2xl">
            {/* Replace the src with an actual AI urban infrastructure image later */}
            <img 
              src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1000" 
              alt="Urban Infrastructure AI Rendering"
              className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent"></div>
            
            {/* Floating Live Data Badge */}
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl">
              <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span>Active Audits</span>
                <span className="text-orange-400">Live Feedback</span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 animate-progress" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Stats (Minimalist Style) */}
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-slate-900">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-black text-white">{stats.flagged}</div>
            <div className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">Discrepancies </div>
          </div>
          <div>
            <div className="text-2xl font-black text-white">{stats.delayed}</div>
            <div className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Stalled Projects</div>
          </div>
          <div>
            <div className="text-2xl font-black text-white">₹214 Cr</div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Budgets Tracked </div>
          </div>
          <div>
            <div className="text-2xl font-black text-white">12.5k</div>
            <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Verified Photos </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;