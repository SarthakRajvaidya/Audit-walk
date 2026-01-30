import React, { useState } from 'react';
import Navbar from './components/Navbar';
import IntelligenceCenter from './components/IntelligenceCenter';
import ProjectArchive from './components/ProjectArchive';
import Hero from './components/Hero';
import ProjectDashboard from './components/ProjectDashboard';
import UploadModal from './components/UploadModal';
import ProjectDetail from './components/ProjectDetail';
import Leaderboard from './components/Leaderboard';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import AuditWalkChatbot from './components/AuditWalkChatbot'; // ✅ CHATBOT IMPORT

import { MOCK_PROJECTS } from './constants';
import { ProjectStatus, Project } from './types';

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeView, setActiveView] = useState<
    'landing' | 'tracking' | 'intelligence' | 'archive'
  >('landing');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Stats calculation
  const stats = {
    total: MOCK_PROJECTS.length,
    flagged: MOCK_PROJECTS.filter(p => p.status === ProjectStatus.FLAGGED).length,
    delayed: MOCK_PROJECTS.filter(p => p.status === ProjectStatus.DELAYED).length
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 selection:bg-orange-500/30">
      
      <Navbar
        onHomeClick={() => setActiveView('landing')}
        onTrackClick={() => setActiveView('tracking')}
        onIntelligenceClick={() => setActiveView('intelligence')}
        onArchiveClick={() => setActiveView('archive')}
      />

      <main className="min-h-screen bg-[#020617]">
        
        {/* LANDING VIEW */}
        {activeView === 'landing' && (
          <>
            <Hero
              stats={stats}
              onTrackClick={() => setActiveView('tracking')}
              onUploadClick={() => setIsUploadModalOpen(true)}
            />

            <section className="relative py-20 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-rose-600 opacity-90"></div>

              <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 text-white relative z-10">
                <div className="max-w-xl text-center md:text-left">
                  <h2 className="text-4xl font-black mb-4 leading-tight uppercase tracking-tighter">
                    Your City. Your Money. <br /> Your Right to Know.
                  </h2>
                  <p className="text-orange-100 font-medium text-lg opacity-90">
                    Help us verify 100% of municipal projects in your ward this month.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setActiveView('tracking')}
                    className="bg-white text-orange-600 px-10 py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-2xl hover:scale-105 transition-all"
                  >
                    Track a Project
                  </button>

                  <button
                    onClick={() => setIsUploadModalOpen(true)}
                    className="bg-slate-900 text-white px-10 py-4 rounded-xl font-black text-xs uppercase tracking-widest border border-white/10 shadow-2xl hover:bg-black transition-all"
                  >
                    Become a Civic Auditor
                  </button>
                </div>
              </div>
            </section>

            <HowItWorks />
          </>
        )}

        {/* TRACKING VIEW */}
        {activeView === 'tracking' && (
          <div className="pt-20">
            <ProjectDashboard onSelectProject={setSelectedProject} />
          </div>
        )}

        {/* INTELLIGENCE VIEW */}
        {activeView === 'intelligence' && (
          <div className="pt-20">
            <IntelligenceCenter stats={stats} />
          </div>
        )}

        {/* ARCHIVE VIEW */}
        {activeView === 'archive' && (
          <div className="pt-20">
            <ProjectArchive />
          </div>
        )}

        <Leaderboard />
      </main>

      <Footer />

      {/* MODALS */}
      {isUploadModalOpen && (
        <UploadModal onClose={() => setIsUploadModalOpen(false)} />
      )}

      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* 🤖 GLOBAL CHATBOT */}
      <AuditWalkChatbot />
    </div>
  );
};

export default App;
