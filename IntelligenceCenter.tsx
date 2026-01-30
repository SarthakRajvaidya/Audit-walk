import React, { useEffect, useRef } from 'react';
import { MOCK_PROJECTS } from '../constants';
import { ProjectStatus } from '../types';

declare const L: any;

const IntelligenceCenter: React.FC<{ stats: any }> = ({ stats }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);

  useEffect(() => {
    // Initialize Map with dark tiles to match the Cyber-Transparency theme
    if (mapRef.current && !leafletMap.current) {
      // Focus on the Solapur/Pune region where your projects are located
      leafletMap.current = L.map(mapRef.current).setView([17.6599, 75.9064], 7);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
      }).addTo(leafletMap.current);

      // Force resize to fix Leaflet rendering in hidden containers
      setTimeout(() => {
        if (leafletMap.current) leafletMap.current.invalidateSize();
      }, 200);

      // Plot only FLAGGED projects to create the "Risk Heatmap"
      MOCK_PROJECTS.filter(p => p.status === ProjectStatus.FLAGGED).forEach(project => {
        const heatIcon = L.divIcon({
          className: 'custom-heat-icon',
          html: `
            <div class="relative">
              <div class="absolute -inset-4 bg-rose-500/20 rounded-full animate-ping"></div>
              <div class="w-3 h-3 bg-rose-500 rounded-full border-2 border-white shadow-[0_0_15px_#f43f5e]"></div>
            </div>`,
          iconSize: [12, 12]
        });

        L.marker(project.coordinates, { icon: heatIcon })
          .addTo(leafletMap.current)
          .bindTooltip(
            `<div class="p-2 font-black uppercase text-[10px]">
              <span class="text-rose-500">Alert: ${project.name}</span><br/>
              <span class="text-slate-400">Discrepancy: 25%</span>
            </div>`, 
            { direction: 'top', className: 'bg-slate-900 border-none shadow-xl' }
          );
      });
    }

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);

  return (
    <section className="pt-32 pb-20 px-6 bg-[#020617]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Risk Alert Panel */}
          <div className="lg:col-span-2 bg-slate-900/50 border border-white/5 rounded-[2.5rem] p-10">
            <h3 className="text-orange-500 font-black text-[10px] uppercase tracking-[0.4em] mb-8">System Telemetry</h3>
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-10">Audit Discrepancy Heatmap</h2>
            
            {/* Live Heatmap Container */}
            <div className="aspect-video bg-slate-950 rounded-3xl border border-white/5 relative overflow-hidden">
              <div ref={mapRef} className="w-full h-full z-10" />
              
              {/* HUD Overlay */}
              <div className="absolute top-6 left-6 z-[1000] bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                <p className="text-[10px] font-black text-white uppercase tracking-widest">
                  Scanning {stats.total} Project Nodes...
                </p>
              </div>
            </div>
          </div>

          {/* Live System Feed */}
          <div className="space-y-6">
            {/* High Risk Flag Card */}
            <div className="bg-rose-500/10 border border-rose-500/20 rounded-3xl p-8 relative overflow-hidden group">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
                <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-widest">High Risk Flag</h4>
              </div>
              <p className="text-white font-bold text-lg leading-tight uppercase tracking-tighter">
                Ward 301: Smart Drainage
              </p>
              <p className="text-xs text-rose-200/60 mt-2 leading-relaxed">
                Physical progress (45%) deviates from official billing (70%) by <span className="text-rose-500 font-black">25%</span>.
              </p>
              <div className="mt-4 text-[9px] font-black text-rose-500/50 uppercase tracking-[0.2em]">
                Ref: AW-2026-SOL-301
              </div>
            </div>

            {/* Integrity Dividend Card */}
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-4">Integrity Dividend</h4>
              <div className="text-3xl font-black text-white mb-1 uppercase tracking-tighter">₹3.42 Cr</div>
              <p className="text-[9px] font-bold text-emerald-200/60 uppercase tracking-wider leading-tight">
                Estimated public funds protected via discrepancy flagging.
              </p>
            </div>

            {/* Efficiency Rank Card */}
            <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-8">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Efficiency Rank</h4>
              <div className="text-4xl font-black text-white mb-2 tracking-tighter">84.2</div>
              <div className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">System-Wide Health Index</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default IntelligenceCenter;