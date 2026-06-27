import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profileInfo } from '../data/portfolioData';

const LoadingScreen: React.FC = () => {
  const [phase, setPhase] = useState<'checking' | 'starting'>('checking');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('starting'), 1500);
    return () => clearTimeout(t1);
  }, []);

  const phaseText = phase === 'checking'
    ? 'Checking for updates...'
    : 'Starting...';

  return (
    <motion.div
      style={{
        width: '100vw',
        height: '100vh',
        backgroundColor: '#2b2d31', // Discord dark background
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 1000,
        fontFamily: "'Inter', sans-serif",
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(5px)' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Pulsing Profile Picture */}
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{
          duration: 1.5,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        style={{ marginBottom: 32 }}
      >
        <img 
          src={profileInfo.avatar} 
          alt="Profile" 
          style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 0 20px rgba(0,0,0,0.5)' }} 
        />
      </motion.div>

      {/* Phase text */}
      <motion.div
        key={phase}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        style={{
          color: '#f2f3f5',
          fontSize: 16,
          fontWeight: 600,
          letterSpacing: '0.2px',
        }}
      >
        {phaseText}
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;
