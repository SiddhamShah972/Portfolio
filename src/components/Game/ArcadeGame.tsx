import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import SmashHitScene from './SmashHit/SmashHitScene';
import UI from './SmashHit/UI';

const ArcadeGame: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    const saved = localStorage.getItem('smash_hit_best');
    if (saved) {
      setBestScore(parseInt(saved, 10));
    }
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying && !isGameOver) {
      interval = setInterval(() => {
        setTimeLeft(t => Math.max(0, t - 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isGameOver]);

  const handleStart = () => {
    setIsPlaying(true);
    setIsGameOver(false);
    setScore(0);
    setTimeLeft(60);
  };

  const handleGameOver = () => {
    setIsPlaying(false);
    setIsGameOver(true);
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem('smash_hit_best', score.toString());
    }
  };

  const handleScore = () => {
    setScore(s => s + 10);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden', borderRadius: 8 }}>
      <UI 
        score={score} 
        bestScore={bestScore} 
        timeLeft={timeLeft}
        isPlaying={isPlaying} 
        isGameOver={isGameOver} 
        onStart={handleStart} 
      />
      
      <div style={{ flex: 1, width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
        {/* We unmount Canvas entirely on game over to reset physics/positions easily */}
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 1.5]}>
          <SmashHitScene 
            isPlaying={isPlaying} 
            onGameOver={handleGameOver} 
            onScore={handleScore} 
          />
        </Canvas>
      </div>
    </div>
  );
};

export default ArcadeGame;
