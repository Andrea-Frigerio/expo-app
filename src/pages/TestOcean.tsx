import React from 'react';

const TestOcean = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative z-10">
      <div className="text-center max-w-md mx-auto p-8">
        <h1 className="text-5xl font-bold text-white mb-6 drop-shadow-lg">
          🌊 Test Ocean
        </h1>
        <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
          <p className="text-white/90 text-lg mb-6">
            The ocean background is working perfectly! 
            <br />
            <span className="text-cyan-300">Dark/Light theme support active.</span>
          </p>
          <div className="space-y-4">
            <a 
              href="/" 
              className="block w-full bg-cyan-600/80 hover:bg-cyan-500/90 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300 backdrop-blur-sm border border-cyan-400/30"
            >
              🏠 Back to Home
            </a>
          </div>
        </div>
        <p className="text-white/70 mt-6 text-sm">
          Ocean animations and theme switching are working beautifully!
        </p>
      </div>
    </div>
  );
};

export default TestOcean; 