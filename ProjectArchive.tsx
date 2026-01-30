import React from 'react';
import { MOCK_PROJECTS } from '../constants';

const ProjectArchive: React.FC = () => {
  // Logic: Filter only for 100% completed projects
  const completedProjects = MOCK_PROJECTS.filter(p => p.progress === 100);

  return (
    <section className="pt-32 pb-20 px-6 bg-[#020617]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Ledger Panel */}
          <div className="lg:col-span-2 bg-slate-900/50 border border-white/5 rounded-[2.5rem] p-10">
            <h3 className="text-emerald-500 font-black text-[10px] uppercase tracking-[0.4em] mb-8">Terminal Ledger Verified</h3>
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-10">Completed Works Archive</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {completedProjects.map(project => (
                <div key={project.id} className="bg-slate-950/50 border border-emerald-500/20 rounded-3xl p-6 group hover:border-emerald-500/50 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-500">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest border border-emerald-500/20 px-2 py-0.5 rounded">Verified</span>
                  </div>
                  <h4 className="text-white font-bold uppercase tracking-tight mb-1">{project.name}</h4>
                  <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-4">{project.id}</p>
                  <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-white">₹{(project.budget / 10000000).toFixed(2)} Cr</span>
                    <span className="text-[10px] font-bold text-slate-400">{project.endDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Archive Statistics Sidebar */}
          <div className="space-y-6">
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-8 relative overflow-hidden group">
              <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-4">Verification Success</h4>
              <div className="text-4xl font-black text-white mb-2 tracking-tighter">{completedProjects.length}</div>
              <p className="text-xs text-emerald-200/60 leading-relaxed">Projects successfully moved to the immutable public record this cycle.</p>
            </div>

            <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-8">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Citizen Participation</h4>
              <div className="text-4xl font-black text-white mb-2 tracking-tighter">1,240+</div>
              <div className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Crowdsourced Validations</div>
            </div>
            
            <div className="bg-blue-600/10 border border-blue-500/20 rounded-3xl p-8">
              <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-4">Departmental Sync</h4>
              <p className="text-white font-bold text-sm leading-tight uppercase tracking-tighter">100% Audit Compliance</p>
              <p className="text-[9px] text-blue-200/60 mt-2 uppercase">Physical vs Financial data parity achieved.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProjectArchive;