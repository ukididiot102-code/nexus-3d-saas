import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function FloatingShape({ position, color, speed }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * speed;
    meshRef.current.rotation.y = time * speed * 0.5;
    meshRef.current.position.y = position[1] + Math.sin(time * speed * 2) * 0.5;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={color} wireframe />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <FloatingShape position={[-3, 1, -5]} color="#4f46e5" speed={0.5} />
      <FloatingShape position={[3, -1, -4]} color="#ec4899" speed={0.3} />
      <FloatingShape position={[0, 2, -6]} color="#06b6d4" speed={0.4} />
      <FloatingShape position={[-2, -2, -3]} color="#8b5cf6" speed={0.6} />
    </>
  );
}

export default function Auth3D() {
  return (
    <div className="absolute inset-0 -z-10 bg-gray-900">
      <Canvas>
        <Scene />
      </Canvas>
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-[2px]" />
    </div>
  );
}