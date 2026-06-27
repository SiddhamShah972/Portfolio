import React, { useState, useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { RigidBody } from '@react-three/rapier';
import * as THREE from 'three';

interface Ball {
  id: number;
  position: [number, number, number];
  velocity: [number, number, number];
}

const BallShooter: React.FC = () => {
  const [balls, setBalls] = useState<Ball[]>([]);
  const { camera, gl } = useThree();

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      // Calculate mouse position in normalized device coordinates (-1 to +1)
      const rect = gl.domElement.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      const vector = new THREE.Vector3(x, y, 0.5);
      vector.unproject(camera);
      const dir = vector.sub(camera.position).normalize();

      // Shoot speed
      const speed = 150;
      
      setBalls(prev => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          position: [camera.position.x, camera.position.y - 0.5, camera.position.z],
          velocity: [dir.x * speed, dir.y * speed, dir.z * speed]
        }
      ]);
      
      // limit balls
      if (balls.length > 20) {
        setBalls(prev => prev.slice(1));
      }
    };

    gl.domElement.addEventListener('pointerdown', handlePointerDown);
    return () => gl.domElement.removeEventListener('pointerdown', handlePointerDown);
  }, [camera, gl, balls]);

  return (
    <>
      {balls.map(ball => (
        <RigidBody
          key={ball.id}
          position={ball.position}
          linearVelocity={ball.velocity}
          type="dynamic"
          colliders="ball"
          restitution={0.5}
          mass={5}
        >
          <mesh castShadow>
            <sphereGeometry args={[0.3, 32, 32]} />
            <meshStandardMaterial color="#c0c0c0" metalness={1} roughness={0.2} />
          </mesh>
        </RigidBody>
      ))}
    </>
  );
};

export default BallShooter;
