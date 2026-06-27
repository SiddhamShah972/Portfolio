import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

interface PlayerProps {
  isPlaying: boolean;
  onGameOver: () => void;
}

const Player: React.FC<PlayerProps> = ({ isPlaying, onGameOver }) => {
  const timeRef = useRef(0);
  
  useFrame((state, delta) => {
    if (!isPlaying) return;
    
    timeRef.current += delta;
    
    // Max time 60s
    if (timeRef.current > 60) {
      onGameOver();
      return;
    }
    
    // Speed curve: starts at 15 units/sec, increases linearly to 50 units/sec at 60s
    const currentSpeed = 15 + (35 * (timeRef.current / 60));
    
    state.camera.position.z -= currentSpeed * delta;
    
    // Subtle bobbing effect
    state.camera.position.y = Math.sin(timeRef.current * 3) * 0.2;
    state.camera.position.x = Math.cos(timeRef.current * 2) * 0.1;
  });

  return null;
};

export default Player;
