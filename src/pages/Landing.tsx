import React from 'react';
import EdgeCompatibleSoundManager from '@/components/EdgeCompatibleSoundManager';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-cyan-900">
      {/* Navigation with Sound Toggle */}
      <nav className="sticky top-0 z-50 bg-black/10 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold text-white">
                <span className="text-cyan-400">Mind</span>
                <span className="text-purple-400">Tide</span>
              </span>
            </div>
            <div className="flex items-center space-x-6">
              <EdgeCompatibleSoundManager className="ml-2" />
            </div>
          </div>
        </div>
      </nav>
      
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Landing Page Test</h1>
          <p className="text-white/80 mb-8">Click anywhere to test the ripple effect</p>
          <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg transition-colors">
            Test Button
          </button>
          

        </div>
      </div>
    </div>
  );
};

export default Landing;