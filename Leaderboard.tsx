import React, { useState } from 'react';
import { WARD_LEADERBOARD, CONTRACTOR_LEADERBOARD } from '../constants';
import { LeaderboardEntry } from '../types';

const LeaderboardCard: React.FC<{ entry: LeaderboardEntry }> = ({ entry }) => {
  const getRankStyle = (rank: number) => {
    if (rank === 1) return { border: 'border-orange-500/50', glow: 'shadow-[0_0_20px_rgba(249,115,22,0.2)]', text: 'text-orange-500' };
    if (rank === 2) return { border: 'border-slate-400/50', glow: 'shadow-[0_0_20px_rgba(148,163,184,0.1)]', text: 'text-slate-300' };
    if (rank === 3) return { border: 'border-amber-700/50', glow: 'shadow-[0_0_20px_rgba(180,83,9,0.1)]', text: 'text-amber-600' };
    return { border: 'border-white/5', glow: '', text: 'text-slate-500' };
  };

  const style = getRankStyle(entry.rank);

  return (
    <div className={`bg-slate-900/40 backdrop-blur-xl rounded-2xl p-6 border ${style.border} ${style.glow} transition-all duration-500 flex flex-col sm:flex-row items-center gap-6 group hover:bg-slate-900/60`}>
      {/* Rank Indicator */}
      <div className="w-14 h-14 rounded-xl bg-slate-950 flex items-center justify-center shrink-0 border border-white/5 relative overflow-hidden">
        <div className={`absolute inset-0 opacity-10 bg-current ${style.text}`}></div>
        <span className={`text-xl font-black ${style.text}`}>
          {entry.rank <= 3 ? ['🥇', '🥈', '🥉'][entry.rank - 1] : `#${entry.rank}`}
        </span>
      </div>
      
      <div className="flex-1 text-center sm:text-left">
        <h4 className="text-lg font-black text-white mb-2 uppercase tracking-tight group-hover:text-orange-400 transition-colors">
          {entry.name}
        </h4>
        <div className="flex items-center justify-center sm:justify-start gap-6">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            {entry.onTimePercentage}% On-Time
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
            {entry.totalFlags} System Flags
          </div>
        </div>
      </div>

      {/* Diagnostic Stats */}
      <div className="flex items-center gap-10 border-t sm:border-t-0 sm:border-l border-white/5 pt-6 sm:pt-0 sm:pl-10">
        <div className="text-center">
          <div className="text-2xl font-black text-white tracking-tighter">{entry.satisfactionScore}</div>
          <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Efficiency</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-black text-orange-500 tracking-tighter">{entry.avgDelay}d</div>
          <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Avg. Latency</div>
        </div>
      </div>
    </div>
  );
};

const Leaderboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'wards' | 'contractors'>('wards');

  return (
    <section id="leaderboard" className="py-32 bg-[#020617] relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.03)_0%,transparent_70%)]"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="text-orange-500 font-black text-[10px] uppercase tracking-[0.4em] mb-4">Performance Metrics</div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter">Transparency Leaderboard</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm font-medium leading-relaxed">
            Real-time algorithmic ranking of municipal performance. High completion rates and low citizen-triggered flags drive accountability.
          </p>
        </div>

        {/* HUD Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/5 shadow-2xl">
            <button 
              onClick={() => setActiveTab('wards')}
              className={`px-10 py-3 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all ${
                activeTab === 'wards' 
                  ? 'bg-orange-600 text-white shadow-[0_0_20px_rgba(234,88,12,0.4)]' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              Wards
            </button>
            <button 
              onClick={() => setActiveTab('contractors')}
              className={`px-10 py-3 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all ${
                activeTab === 'contractors' 
                  ? 'bg-orange-600 text-white shadow-[0_0_20px_rgba(234,88,12,0.4)]' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              Contractors
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {(activeTab === 'wards' ? WARD_LEADERBOARD : CONTRACTOR_LEADERBOARD).map(entry => (
            <LeaderboardCard key={entry.id} entry={entry} />
          ))}
        </div>

        <div className="mt-16 flex items-center justify-center gap-4 text-[9px] font-bold text-slate-600 uppercase tracking-[0.3em]">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
          Telemetry Synced: {new Date().toLocaleTimeString()}
        </div>
      </div>
    </section>
  );
};

export default Leaderboard;