import React from 'react';
import ClickRipple from '@/components/ClickRipple';

const TestOcean = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-cyan-900">
      <ClickRipple className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Click Ripple Test</h1>
          <p className="text-white/80 mb-8">Click anywhere on this page to test the ripple effect</p>
          <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg transition-colors">
            Test Button
          </button>
        </div>
      </ClickRipple>
    </div>
  );
};

export default TestOcean; 