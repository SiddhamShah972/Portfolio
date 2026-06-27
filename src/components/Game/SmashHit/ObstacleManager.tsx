import React, { useMemo } from 'react';
import Obstacle from './Obstacle';

interface ObstacleManagerProps {
  onScore: () => void;
}

const ObstacleManager: React.FC<ObstacleManagerProps> = ({ onScore }) => {
  // Generate 200 procedural obstacles along the Z axis (forward is -Z)
  const obstacles = useMemo(() => {
    const obs = [];
    let currentZ = -50;
    for (let i = 0; i < 200; i++) {
      // spacing between 15 and 30
      currentZ -= 15 + Math.random() * 15;
      
      // x position between -10 and 10
      const x = (Math.random() - 0.5) * 20;
      
      // y position between -2 and 8
      const y = -2 + Math.random() * 10;

      // size for cone: radius and height
      const radius = 1.5 + Math.random() * 2;
      const height = 4 + Math.random() * 6;

      obs.push({
        id: i,
        position: [x, y, currentZ] as [number, number, number],
        size: [radius, height, 0.2] as [number, number, number]
      });
    }
    return obs;
  }, []);

  return (
    <>
      {obstacles.map(ob => (
        <Obstacle 
          key={ob.id}
          position={ob.position} 
          size={ob.size} 
          onShatter={onScore}
        />
      ))}
      
      {/* Floor / Tunnel */}
      {/* We can skip a physics floor if we just want flying obstacles in a void, which looks cooler for synthwave/glass */}
    </>
  );
};

export default ObstacleManager;
