import React from 'react';
import { Physics } from '@react-three/rapier';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { Stars, Cloud } from '@react-three/drei';
import Player from './Player';
import ObstacleManager from './ObstacleManager';
import BallShooter from './BallShooter';

interface SmashHitSceneProps {
  isPlaying: boolean;
  onGameOver: () => void;
  onScore: () => void;
}

const SynthCity = () => {
  const leftBuildings = React.useMemo(() => {
    return Array.from({ length: 120 }).map((_, i) => {
      const height = 15 + Math.random() * 40;
      return {
        key: `L-${i}`,
        position: [-25 - Math.random() * 5, height / 2 - 2, -i * 50 - Math.random() * 20] as const,
        args: [12, height, 15] as const,
        emissiveIntensity: Math.random() > 0.8 ? 0.4 : 0
      };
    });
  }, []);

  const rightBuildings = React.useMemo(() => {
    return Array.from({ length: 120 }).map((_, i) => {
      const height = 15 + Math.random() * 40;
      return {
        key: `R-${i}`,
        position: [25 + Math.random() * 5, height / 2 - 2, -i * 50 - Math.random() * 20] as const,
        args: [12, height, 15] as const,
        emissiveIntensity: Math.random() > 0.8 ? 0.4 : 0
      };
    });
  }, []);

  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -2.5, -3000]} receiveShadow>
        <boxGeometry args={[100, 1, 6000]} />
        <meshStandardMaterial color="#050510" roughness={0.2} metalness={0.8} />
      </mesh>
      
      {/* Grid Floor Overlay */}
      {Array.from({ length: 20 }).map((_, i) => (
        <gridHelper key={`grid-${i}`} args={[300, 100, 0xff00ff, 0x00e5ff]} position={[0, -1.9, -150 - (i * 300)]} />
      ))}
      
      {/* Buildings Left */}
      {leftBuildings.map((b) => (
        <mesh key={b.key} position={b.position}>
          <boxGeometry args={b.args} />
          <meshStandardMaterial color="#0a0a1a" roughness={0.7} emissive="#ff00ff" emissiveIntensity={b.emissiveIntensity} />
        </mesh>
      ))}
      
      {/* Buildings Right */}
      {rightBuildings.map((b) => (
        <mesh key={b.key} position={b.position}>
          <boxGeometry args={b.args} />
          <meshStandardMaterial color="#0a0a1a" roughness={0.7} emissive="#00e5ff" emissiveIntensity={b.emissiveIntensity} />
        </mesh>
      ))}
    </group>
  );
};

const SmashHitScene: React.FC<SmashHitSceneProps> = ({ isPlaying, onGameOver, onScore }) => {
  return (
    <>
      <color attach="background" args={['#020205']} />
      <fog attach="fog" args={['#020205', 20, 180]} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={1} fade speed={2} />
      <Cloud position={[0, 10, -50]} speed={0.2} opacity={0.3} color="#ff00ff" segments={20} />
      <Cloud position={[0, 10, -100]} speed={0.2} opacity={0.3} color="#00e5ff" segments={20} />
      
      <ambientLight intensity={0.2} color="#ffffff" />
      <directionalLight position={[10, 20, 10]} intensity={2.5} color="#ff00ff" castShadow />
      <directionalLight position={[-10, 20, 10]} intensity={2.5} color="#00e5ff" castShadow />
      <spotLight position={[0, 5, -50]} angle={0.8} penumbra={1} intensity={5} color="#ffffff" />
      
      <Physics gravity={[0, -15, 0]}>
        <Player isPlaying={isPlaying} onGameOver={onGameOver} />
        {isPlaying && <BallShooter />}
        <ObstacleManager onScore={onScore} />
        <SynthCity />
      </Physics>

      <EffectComposer disableNormalPass>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={1.5} mipmapBlur={false} resolutionScale={0.5} />
        <Vignette eskil={false} offset={0.1} darkness={1.2} />
      </EffectComposer>
    </>
  );
};

export default SmashHitScene;
