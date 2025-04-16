import { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls, PresentationControls, Float, Environment } from '@react-three/drei';

// 3D animated doctor model 
const DoctorModel = () => {
  const meshRef = useRef<THREE.Group>(null!);
  
  // Animation for breathing effect
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.5) * 0.05;
    }
  });
  
  return (
    <group ref={meshRef} dispose={null}>
      {/* Simplified doctor model using basic shapes */}
      <mesh position={[0, 0, 0]} castShadow>
        {/* Head */}
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#FFD8B9" />
      </mesh>
      
      {/* Body */}
      <mesh position={[0, -1.1, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.5, 1.2, 32]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      
      {/* Medical coat details */}
      <mesh position={[0, -1.1, 0.41]} castShadow>
        <boxGeometry args={[0.2, 0.6, 0.01]} />
        <meshStandardMaterial color="#0EA5E9" />
      </mesh>
      
      {/* Stethoscope - animated */}
      <mesh position={[0, -0.8, 0.42]} castShadow>
        <torusGeometry args={[0.15, 0.02, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[0, -1, 0.42]} castShadow>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#0EA5E9" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Arms */}
      <mesh position={[-0.55, -1.1, 0]} rotation={[0, 0, -0.2]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 32]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      
      <mesh position={[0.55, -1.1, 0]} rotation={[0, 0, 0.2]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 32]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      
      {/* Hands */}
      <mesh position={[-0.7, -1.4, 0]} castShadow>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#FFD8B9" />
      </mesh>
      
      <mesh position={[0.7, -1.4, 0]} castShadow>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#FFD8B9" />
      </mesh>
      
      {/* Legs */}
      <mesh position={[-0.25, -2, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 1, 32]} />
        <meshStandardMaterial color="#2C3E50" />
      </mesh>
      
      <mesh position={[0.25, -2, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 1, 32]} />
        <meshStandardMaterial color="#2C3E50" />
      </mesh>
    </group>
  );
};

// Floating medical symbols
const FloatingSymbols = () => {
  const group = useRef<THREE.Group>(null!);
  
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });
  
  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[1.2, 0, 0]} castShadow>
          <torusGeometry args={[0.3, 0.05, 16, 32]} />
          <meshStandardMaterial color="#0EA5E9" emissive="#0EA5E9" emissiveIntensity={0.3} />
        </mesh>
      </Float>
      
      <Float speed={1.5} rotationIntensity={0.7} floatIntensity={0.7}>
        <mesh position={[-1, 0.5, 0.5]} castShadow>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={0.3} />
        </mesh>
      </Float>
      
      <Float speed={2.5} rotationIntensity={0.3} floatIntensity={1.2}>
        <mesh position={[0, 1.2, -0.5]} castShadow>
          <icosahedronGeometry args={[0.25, 0]} />
          <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={0.3} />
        </mesh>
      </Float>
    </group>
  );
};

// Scene component for Three.js
const ThreeDScene = () => {
  return (
    <Canvas 
      shadows 
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} castShadow />
      <directionalLight position={[-5, 5, 5]} intensity={1} castShadow />
      
      <PresentationControls
        global
        rotation={[0, 0, 0]}
        polar={[-0.2, 0.2]}
        azimuth={[-0.5, 0.5]}
        config={{ mass: 2, tension: 400 }}
        snap={{ mass: 4, tension: 400 }}
      >
        <DoctorModel />
        <FloatingSymbols />
      </PresentationControls>
      
      <Environment preset="city" />
    </Canvas>
  );
};

// Main AnimatedDoctor component
const AnimatedDoctor = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);
  
  return (
    <div 
      className={`relative w-full max-w-md mx-auto h-[450px] transform transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="absolute inset-0 z-10">
        <ThreeDScene />
      </div>
      
      {/* Fallback SVG for browsers that don't support WebGL */}
      <div className="absolute inset-0 z-0 opacity-0">
        <svg 
          width="300" 
          height="400" 
          viewBox="0 0 300 400" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="mx-auto"
        >
          {/* Doctor's head */}
          <circle cx="150" cy="80" r="60" fill="#FFD8B9" />
          
          {/* Hair */}
          <path d="M110 50C110 50 100 90 130 110C160 130 190 110 190 110C190 110 200 70 180 40C160 10 110 20 110 50Z" fill="#4B4B4B" />
          
          {/* Eyes */}
          <circle cx="130" cy="70" r="5" fill="#333" />
          <circle cx="170" cy="70" r="5" fill="#333" />
          
          {/* Smile */}
          <path d="M135 90C135 90 145 100 165 90" stroke="#333" strokeWidth="2" strokeLinecap="round" />
          
          {/* Medical coat */}
          <path d="M90 150C90 150 100 120 150 120C200 120 210 150 210 150L200 300H100L90 150Z" fill="#FFFFFF" />
          <path d="M90 150C90 150 100 120 150 120C200 120 210 150 210 150L200 300H100L90 150Z" stroke="#CCCCCC" strokeWidth="1" />
        </svg>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-0 w-8 h-8 bg-blue-200 rounded-full opacity-40 animate-float"></div>
      <div className="absolute bottom-32 right-4 w-6 h-6 bg-green-200 rounded-full opacity-40 animate-float" style={{ animationDelay: "1s" }}></div>
      <div className="absolute top-40 right-10 w-10 h-10 bg-red-200 rounded-full opacity-40 animate-float" style={{ animationDelay: "1.5s" }}></div>
    </div>
  );
};

export default AnimatedDoctor;
