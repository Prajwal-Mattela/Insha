import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './index.css';
import ValentineProposal from './components/ValentineProposal';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="w-full h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          className="w-full h-full object-cover opacity-40"
        >
          {/* User needs to replace this with their video */}
          <source src="/insha-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 via-transparent to-slate-900/60"></div>
      </div>

      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20 -top-20 -right-20"
        animate={{
          x: Math.sin(mousePosition.x * 0.001) * 50,
          y: Math.cos(mousePosition.y * 0.001) * 50,
        }}
        transition={{ type: 'spring', damping: 50, mass: 1 }}
      />
      <motion.div
        className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 -bottom-20 -left-20"
        animate={{
          x: Math.sin(mousePosition.x * 0.0015) * 50,
          y: Math.cos(mousePosition.y * 0.0015) * 50,
        }}
        transition={{ type: 'spring', damping: 50, mass: 1 }}
      />

      {/* Main Content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-4">
        <ValentineProposal name="Insha" />
      </div>
    </div>
  );
}

export default App;
