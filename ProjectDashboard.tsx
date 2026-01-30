import React, { useState, useEffect, useRef } from 'react';
import { MOCK_PROJECTS } from '../constants';
import { Project, ProjectStatus } from '../types';

declare const L: any;

const StatusPill: React.FC<{ status: ProjectStatus }> = ({ status }) => {
  const colors = {
    [ProjectStatus.ON_TRACK]: 'border-emerald-500/50 text-emerald-500 bg-emerald-500/10',
    [ProjectStatus.DELAYED]: 'border-amber-500/50 text-amber-500 bg-amber-500/10',
    [ProjectStatus.FLAGGED]: 'border-rose-500/50 text-rose-500 bg-rose-500/10',
  };

  return (
    <span className={`px-2 py-0.5 rounded text-[8px] font-black border uppercase tracking-widest ${colors[status]}`}>
      {status}
    </span>
  );
};

const ProjectCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(project.progress);
    }, 100);
    return () => clearTimeout(timer);
  }, [project.progress]);

  return (
    <div 
      className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 border border-white/5 hover:border-orange-500/50 hover:-translate-y-1 transition-all duration-500 cursor-pointer group relative overflow-hidden"
      onClick={onClick}
    >
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-orange-500/10 transition-colors"></div>

      <div className="flex justify-between items-start mb-5 relative z-10">
        <div className="max-w-[70%]">
          <h3 className="text-sm font-bold text-white leading-tight mb-1 group-hover:text-orange-400 transition-colors uppercase tracking-tight">{project.name}</h3>
          <p className="text-[9px] font-black text-slate-500 tracking-[0.2em] uppercase">{project.id}</p>
        </div>
        <StatusPill status={project.status} />
      </div>

      <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-6 relative z-10 text-[10px]">
        <div>
          <p className="text-[8px] text-slate-600 uppercase font-black tracking-widest mb-0.5">Budget</p>
          <p className="font-bold text-white">₹{(project.budget / 10000000).toFixed(2)} Cr</p>
        </div>
        <div>
          <p className="text-[8px] text-slate-600 uppercase font-black tracking-widest mb-0.5">Location</p>
          <p className="font-bold text-slate-400 truncate">{project.location}</p>
        </div>
      </div>

      <div className="relative pt-1 z-10">
        <div className="overflow-hidden h-1 mb-2 flex rounded bg-slate-800">
          <div 
            style={{ width: `${animatedProgress}%` }} 
            className={`transition-all duration-1000 ease-out ${
              project.status === ProjectStatus.FLAGGED ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' : 
              project.status === ProjectStatus.DELAYED ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 
              'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]'
            }`}
          ></div>
        </div>
        <div className="flex justify-between text-[8px] text-slate-600 font-bold uppercase tracking-widest">
          <span>{project.startDate}</span>
          <span>EST. {project.endDate}</span>
        </div>
      </div>
    </div>
  );
};

const ProjectDashboard: React.FC<{ onSelectProject: (p: Project) => void }> = ({ onSelectProject }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);

  const filteredProjects = MOCK_PROJECTS.filter(project => 
  project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
  project.id.toLowerCase().includes(searchTerm.toLowerCase())
);

  useEffect(() => {
    if (viewMode === 'map' && mapRef.current && !leafletMap.current) {
      leafletMap.current = L.map(mapRef.current).setView([20.5937, 78.9629], 5);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
      }).addTo(leafletMap.current);

      // Recalculate size to prevent gray boxes in Leaflet
      setTimeout(() => {
        if (leafletMap.current) leafletMap.current.invalidateSize();
      }, 200);

      MOCK_PROJECTS.forEach(project => {
        const color = project.status === ProjectStatus.FLAGGED ? '#f43f5e' : project.status === ProjectStatus.DELAYED ? '#f59e0b' : '#10b981';
        
        const customIcon = L.divIcon({
          className: 'custom-div-icon',
          html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid #020617; box-shadow: 0 0 10px ${color}88;"></div>`,
          iconSize: [12, 12],
          iconAnchor: [6, 6]
        });

        const marker = L.marker(project.coordinates, { icon: customIcon }).addTo(leafletMap.current);
        marker.on('click', () => onSelectProject(project));
      });
    }

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, [viewMode, onSelectProject]);

  return (
    <section id="projects" className="py-24 bg-[#020617] relative min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="text-orange-500 font-black text-[10px] uppercase tracking-[0.4em] mb-4">Registry Live Feed</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter uppercase font-mono">Infrastructure Ledger</h2>
            
            <div className="mt-8 relative max-w-md">
              <input 
                type="text"
                placeholder="Diagnostic Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:ring-1 focus:ring-orange-500/50 outline-none transition-all"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </div>
            </div>
          </div>
          
          <div className="flex items-center p-1 bg-white/5 rounded-xl border border-white/10">
            <button 
              onClick={() => setViewMode('grid')}
              className={`px-6 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all ${viewMode === 'grid' ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Grid View
            </button>
            <button 
              onClick={() => setViewMode('map')}
              className={`px-6 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all ${viewMode === 'map' ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Map View
            </button>
          </div>
        </div>

        <div className="relative h-[600px]">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-700 h-full overflow-y-auto pr-2">
              {filteredProjects.map(project => (
                <ProjectCard key={project.id} project={project} onClick={() => onSelectProject(project)} />
              ))}
            </div>
          ) : (
            <div className="w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative">
              {/* Map Layer */}
              <div ref={mapRef} className="w-full h-full z-10" />
              
              {/* Legend Overlay */}
              <div className="absolute bottom-6 right-6 z-[1000] bg-[#0F172A]/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-2xl">
                <div className="text-[9px] font-black uppercase tracking-widest text-slate-500 mb-3">Telemetry Legend</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-300">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div> On Track
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-300">
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></div> Delayed
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-300">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]"></div> Flagged
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectDashboard;