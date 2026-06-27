import React, { useState, useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';
import * as THREE from 'three';

interface ObstacleProps {
  position: [number, number, number];
  size?: [number, number, number];
  onShatter?: () => void;
}

const Obstacle: React.FC<ObstacleProps> = ({ position, size = [4, 4, 0.2], onShatter }) => {
  const [shattered, setShattered] = useState(false);
  
  // Shard physics configuration
  const shardCount = 15;
  const shardSize = 0.5;
  const shardPositions = useMemo(() => {
    return Array.from({ length: shardCount }).map(() => {
      return [
        position[0] + (Math.random() - 0.5) * size[0],
        position[1] + (Math.random() - 0.5) * size[1],
        position[2] + (Math.random() - 0.5) * 0.5
      ] as [number, number, number];
    });
  }, [position, size]);

  const glassMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: 0x00ffff,
    metalness: 0.5,
    roughness: 0.2,
    transmission: 0.2, // Much more solid/visible
    ior: 1.5,
    thickness: 1.5,
    transparent: true,
    opacity: 1, // Full opacity
    emissive: 0x00e5ff,
    emissiveIntensity: 0.6, // Glowing neon crystal
    clearcoat: 1,
    clearcoatRoughness: 0.1
  }), []);

  const handleImpact = () => {
    if (!shattered) {
      setShattered(true);
      if (onShatter) onShatter();
    }
  };

  if (shattered) {
    return (
      <>
        {shardPositions.map((pos, idx) => (
          <RigidBody key={idx} position={pos} type="dynamic" colliders="hull" mass={0.5}>
            <mesh castShadow receiveShadow>
              <octahedronGeometry args={[shardSize, 0]} />
              <primitive object={glassMaterial} attach="material" />
            </mesh>
          </RigidBody>
        ))}
      </>
    );
  }

  return (
    <RigidBody type="fixed" position={position} onCollisionEnter={handleImpact}>
      <mesh receiveShadow castShadow>
        <octahedronGeometry args={[size[0], 0]} />
        <primitive object={glassMaterial} attach="material" />
      </mesh>
    </RigidBody>
  );
};

export default Obstacle;
