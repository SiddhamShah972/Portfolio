import React from 'react';
import { motion } from 'framer-motion';

interface UIProps {
  score: number;
  bestScore: number;
  timeLeft: number;
  isPlaying: boolean;
  isGameOver: boolean;
  onStart: () => void;
}

const UI: React.FC<UIProps> = ({ score, bestScore, timeLeft, isPlaying, isGameOver, onStart }) => {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
      {/* HUD */}
      {isPlaying && (
        <div style={{ position: 'absolute', top: 20, left: 20, display: 'flex', gap: 24, padding: '12px 24px', backgroundColor: 'rgba(10, 10, 15, 0.6)', backdropFilter: 'blur(10px)', borderRadius: 12, border: '1px solid rgba(0, 229, 255, 0.3)', boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Score</span>
            <span style={{ color: '#fff', fontSize: 28, fontWeight: 'bold', textShadow: '0 0 10px rgba(0,229,255,0.8)' }}>{score}</span>
          </div>
          <div style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.2)' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Best</span>
            <span style={{ color: 'var(--brand-color)', fontSize: 20, fontWeight: 600, textShadow: '0 0 10px rgba(0,255,160,0.5)' }}>{bestScore}</span>
          </div>
          <div style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.2)' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Time</span>
            <span style={{ color: timeLeft <= 10 ? '#ff00ff' : '#00e5ff', fontSize: 28, fontWeight: 'bold', textShadow: timeLeft <= 10 ? '0 0 15px #ff00ff' : '0 0 10px #00e5ff' }}>
              {timeLeft}s
            </span>
          </div>
        </div>
      )}

      {/* Start / Game Over Screen */}
      {(!isPlaying || isGameOver) && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(2, 2, 5, 0.7)', backdropFilter: 'blur(8px)' }}>
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            style={{ textAlign: 'center', padding: '48px 64px', backgroundColor: 'rgba(10, 10, 15, 0.85)', borderRadius: 24, border: '1px solid rgba(0, 229, 255, 0.2)', boxShadow: '0 20px 50px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.05)', pointerEvents: 'auto' }}
          >
            <h1 style={{ color: '#fff', fontSize: 56, fontWeight: 900, marginBottom: 8, letterSpacing: 2, textShadow: '0 0 20px rgba(0,229,255,0.6)' }}>
              {isGameOver ? 'SYSTEM FAILURE' : 'NEON SHATTER'}
            </h1>
            
            {isGameOver && (
              <div style={{ marginBottom: 40, display: 'flex', justifyContent: 'center', gap: 32, marginTop: 24 }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: 14, letterSpacing: 1 }}>Final Score</span>
                  <span style={{ color: '#00e5ff', fontSize: 36, fontWeight: 'bold', textShadow: '0 0 15px rgba(0,229,255,0.5)' }}>{score}</span>
                </div>
                <div style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.1)' }} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: 14, letterSpacing: 1 }}>Best Score</span>
                  <span style={{ color: '#ff00ff', fontSize: 36, fontWeight: 'bold', textShadow: '0 0 15px rgba(255,0,255,0.5)' }}>{bestScore}</span>
                </div>
              </div>
            )}
            
            {!isGameOver && (
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 18, marginBottom: 40, maxWidth: 350, lineHeight: 1.6, margin: '0 auto 40px' }}>
                Shoot metal spheres to shatter glass obstacles. The simulation accelerates over time. Survive for 60 seconds.
              </div>
            )}

            <button 
              onClick={onStart}
              style={{
                background: 'linear-gradient(135deg, #00e5ff 0%, #ff00ff 100%)',
                color: '#fff',
                border: 'none',
                padding: '16px 56px',
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: 2,
                borderRadius: 50,
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(0, 229, 255, 0.4)',
                transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
              className="interactive"
              onMouseOver={e => {
                e.currentTarget.style.transform = 'scale(1.08) translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(255, 0, 255, 0.5)';
              }}
              onMouseOut={e => {
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 229, 255, 0.4)';
              }}
            >
              {isGameOver ? 'REBOOT' : 'INITIALIZE'}
            </button>
          </motion.div>
        </div>
      )}
      
      {/* Crosshair */}
      {isPlaying && (
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Outer Ring */}
          <div style={{ position: 'absolute', width: 24, height: 24, borderRadius: '50%', border: '2px solid rgba(0, 229, 255, 0.4)', boxShadow: '0 0 10px rgba(0,229,255,0.2), inset 0 0 10px rgba(0,229,255,0.2)' }} />
          {/* Inner Dot */}
          <div style={{ position: 'absolute', width: 4, height: 4, borderRadius: '50%', backgroundColor: '#fff', boxShadow: '0 0 5px #fff' }} />
        </div>
      )}
    </div>
  );
};

export default UI;
