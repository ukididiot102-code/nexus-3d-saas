import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, PerspectiveCamera } from '@react-three/drei';
import { ArrowLeft, Clock, Trophy, Pause, Play } from 'lucide-react';

const RotatingBox = ({ onScore }) => {
  const meshRef = useRef();
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <mesh 
      ref={meshRef} 
      onClick={() => onScore(10)}
      onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'auto'}
    >
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#8b5cf6" metalness={0.7} roughness={0.2} />
    </mesh>
  );
};

const GamePlayer = () => {
  const { gameId } = useParams();
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleScore = (points) => {
    if (isPlaying) {
      setScore(s => s + points);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* HUD Overlay */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start pointer-events-none z-10">
        <Link 
          to="/dashboard" 
          className="pointer-events-auto flex items-center text-white/70 hover:text-white transition-colors bg-black/30 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Exit Game
        </Link>
        
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-black/40 text-violet-400 px-5 py-2 rounded-full backdrop-blur-md border border-violet-500/20 shadow-lg">
            <Trophy className="w-5 h-5" />
            <span className="font-mono text-xl font-bold">{score}</span>
          </div>
          
          <div className="flex items-center gap-2 bg-black/40 text-cyan-400 px-5 py-2 rounded-full backdrop-blur-md border border-cyan-500/20 shadow-lg">
            <Clock className="w-5 h-5" />
            <span className="font-mono text-xl font-bold">{formatTime(timeElapsed)}</span>
          </div>
        </div>
      </div>

      {/* Pause/Play Control */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="pointer-events-auto bg-white/10 hover:bg-white/20 text-white p-4 rounded-full backdrop-blur-md transition-all border border-white/10"
        >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
        </button>
      </div>

      {/* 3D Game Canvas */}
      <Canvas className="w-full h-full">
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <color attach="background" args={['#0f172a']} />
        
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} color="#8b5cf6" intensity={0.5} />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        {isPlaying && <RotatingBox onScore={handleScore} />}
        
        <OrbitControls enableZoom={false} autoRotate={!isPlaying} autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};

export default GamePlayer;