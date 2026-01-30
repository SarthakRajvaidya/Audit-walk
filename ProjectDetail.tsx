import React, { useState, useEffect } from 'react';
import { Project, ProjectStatus } from '../types';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onClose }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [animatedFinancial, setAnimatedFinancial] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(project.progress);
      setAnimatedFinancial(85); 
    }, 100);
    return () => clearTimeout(timer);
  }, [project.progress]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Heavy Blur Backdrop */}
      <div className="absolute inset-0 bg-[#020617]/90 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative bg-[#0F172A] border border-white/10 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[2rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-in fade-in zoom-in duration-300">
        
        {/* HUD Header */}
        <div className="sticky top-0 bg-[#0F172A]/80 backdrop-blur-xl border-b border-white/5 px-8 py-6 flex items-center justify-between z-50">
          <div>
            <div className="flex items-center gap-4 mb-1">
              <h2 className="text-2xl font-black text-white uppercase tracking-tighter">{project.name}</h2>
              <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-widest border ${
                project.status === ProjectStatus.ON_TRACK ? 'border-emerald-500/50 text-emerald-500 bg-emerald-500/10' : 
                project.status === ProjectStatus.DELAYED ? 'border-amber-500/50 text-amber-500 bg-amber-500/10' : 
                'border-rose-500/50 text-rose-500 bg-rose-500/10'
              }`}>
                {project.status}
              </span>
    </div>
    <p className="text-[10px] font-black text-slate-500 tracking-[0.2em] uppercase">Diagnostic ID: {project.id}</p>
  </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-slate-400 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Diagnostic Info */}
            <div className="lg:col-span-2 space-y-8">
              <section className="bg-slate-900/50 p-8 rounded-3xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-orange-500/50"></div>
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4">Project Intelligence</h3>
                <p className="text-slate-300 leading-relaxed text-lg font-medium">{project.description}</p>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Financial HUD */}
                <section className="bg-slate-900/50 p-8 rounded-3xl border border-white/5">
                  <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6">Fund Allocation</h3>
                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <span className="text-2xl font-black text-white tracking-tighter">₹{(project.budget).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${animatedFinancial}%` }}
                        className="bg-orange-500 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(249,115,22,0.4)]"
                      ></div>
                    </div>
                    <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                      <span>Released: 85%</span>
                      <span className="text-orange-400">Utilized: 72%</span>
                    </div>
                  </div>
                </section>

                {/* Audit HUD */}
                <section className="bg-orange-600 p-8 rounded-3xl shadow-[0_20px_40px_rgba(234,88,12,0.2)] relative overflow-hidden group">
                  <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                  <h3 className="text-[10px] font-black text-orange-200 uppercase tracking-[0.3em] mb-6">Audit Progress</h3>
                  <div className="flex items-center gap-6">
                    <div className="flex-1 text-white">
                      <div className="text-5xl font-black tracking-tighter mb-1">{project.progress}%</div>
                      <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">Verified Reality</div>
                    </div>
                    <div className="w-20 h-20 rounded-full border-4 border-white/20 flex items-center justify-center relative">
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle cx="32" cy="32" r="28" fill="transparent" stroke="currentColor" strokeWidth="4" className="text-white/10" />
                        <circle 
                          cx="32" cy="32" r="28" fill="transparent" stroke="currentColor" strokeWidth="4" 
                          strokeDasharray={`${2 * Math.PI * 28}`} 
                          strokeDashoffset={`${2 * Math.PI * 28 * (1 - animatedProgress/100)}`} 
                          className="text-white transition-all duration-1000" 
                        />
                      </svg>
                    </div>
                  </div>
                </section>
              </div>
            </div>

            {/* Diagnostic Sidebar */}
            <div className="space-y-6">
              <div className="bg-slate-900/50 p-6 rounded-3xl border border-white/5">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6">Registry Data</h4>
                <div className="space-y-6">
                  <div>
                    <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1 block">Contractor Entity</label>
                    <p className="text-sm font-bold text-white tracking-tight uppercase">{project.contractor}</p>
                  </div>
                  <div>
                    <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1 block">Supervising Dept</label>
                    <p className="text-sm font-bold text-white tracking-tight uppercase">{project.department}</p>
                  </div>
                </div>
              </div>

              {/* Red-Alert for Flagged Projects */}
              {project.status === ProjectStatus.FLAGGED && (
                <div className="bg-rose-500/10 p-6 rounded-3xl border border-rose-500/20">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 bg-rose-500 rounded-full animate-ping"></div>
                    <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.3em]">Critical Discrepancy</h4>
                  </div>
                  <p className="text-[11px] text-rose-200/70 font-medium leading-relaxed mb-4 italic">
                    Evidence suggests {project.flags} ground-level variations from official claims.
                  </p>
                  <div className="text-[9px] font-black text-rose-500 uppercase tracking-widest p-2 bg-rose-500/10 rounded border border-rose-500/20 text-center">
                    RE-AUDIT PROTOCOL ACTIVE
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-12 flex justify-center">
             <button className="group flex items-center gap-3 bg-white text-slate-900 px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:bg-orange-500 hover:text-white transition-all transform hover:-translate-y-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                Initiate Field Audit
             </button>
          </div>
        </div>
      </div>
      {/* Financial HUD */}
                <section className="bg-slate-900/50 p-8 rounded-3xl border border-white/5">
                  <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6">Fund Allocation</h3>
                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <span className="text-2xl font-black text-white tracking-tighter">₹{(project.budget).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${animatedFinancial}%` }}
                        className="bg-orange-500 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(249,115,22,0.4)]"
                      ></div>
                    </div>
                    <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                      <span>Released: {project.released}%</span>
                      <span className="text-orange-400">Utilized: {project.utilized}%</span>
                    </div>
                  </div>
                </section>
    </div>
  );
};

export default ProjectDetail;