import React from 'react';
import WeddingInvitationGenerator from './components/WeddingInvitationGenerator';
import EventInvitationGenerator from './components/EventInvitationGenerator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-slate-800 text-white p-4 sm:p-6 lg:p-8 bg-grid-pattern">
      <header className="text-center mb-10">
        <h1 className="font-tangerine text-6xl md:text-8xl bg-gradient-to-r from-amber-200 to-yellow-400 text-transparent bg-clip-text">AI Invitation Artisan</h1>
        <p className="text-slate-300 mt-2 text-lg">Crafting memories for your special moments</p>
         <div className="flex justify-center mt-4">
            <svg width="200" height="20" viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 10H80L90 2L110 18L120 10H200" stroke="url(#gold-gradient)" strokeWidth="2"/>
              <defs>
                <linearGradient id="gold-gradient" x1="0" y1="10" x2="200" y2="10" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FBBF24" stopOpacity="0"/>
                  <stop stopColor="#FBBF24"/>
                  <stop offset="1" stopColor="#FBBF24" stopOpacity="0"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
      </header>
      
      <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        <WeddingInvitationGenerator />
        <EventInvitationGenerator />
      </main>

      <footer className="text-center mt-12 text-slate-500 text-sm">
        <p>Powered by Google Gemini. Designs are AI-generated and for illustrative purposes.</p>
      </footer>
    </div>
  );
};

export default App;