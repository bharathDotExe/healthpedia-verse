// @ts-nocheck
import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PresentationControls } from '@react-three/drei';

// Properly typed ref for Doctor3DHead
const Doctor3DHead = () => {
  const meshRef = useRef<THREE.Group>(null!);
  const { viewport, mouse } = useThree();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.5) * 0.02;
      
      const targetRotationX = THREE.MathUtils.lerp(-0.2, 0.2, (mouse.y + 1) / 2);
      const targetRotationY = THREE.MathUtils.lerp(-0.3, 0.3, (mouse.x + 1) / 2);
      
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotationX,
        0.05
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotationY,
        0.05
      );
    }
  });
  
  return (
    <group ref={meshRef} dispose={null}>
      {/* @ts-ignore - React Three Fiber type issue */}
      {/* Head */}
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#FFD8B9" />
      </mesh>
      
      {/* Hair */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <sphereGeometry args={[0.52, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color="#4B4B4B" />
      </mesh>
      
      {/* Eyes - White part */}
      <mesh position={[-0.15, 0.05, 0.4]} castShadow>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0.15, 0.05, 0.4]} castShadow>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      
      {/* Pupils */}
      <mesh position={[-0.15, 0.05, 0.46]} castShadow>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[0.15, 0.05, 0.46]} castShadow>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      
      {/* Nose */}
      <mesh position={[0, -0.05, 0.45]} castShadow>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#FFCFB6" />
      </mesh>
      
      {/* Smile */}
      <mesh position={[0, -0.15, 0.4]} rotation={[Math.PI * 0.1, 0, 0]} castShadow>
        <torusGeometry args={[0.2, 0.02, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      
      {/* Stethoscope */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <torusGeometry args={[0.3, 0.03, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#0EA5E9" metalness={0.5} roughness={0.5} />
      </mesh>
    </group>
  );
};

const Doctor3DModel = ({ size = 50 }) => {
  return (
    <div style={{ width: size, height: size }}>
      <Canvas 
        camera={{ position: [0, 0, 2], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        
        <PresentationControls
          global={false}
          rotation={[0, 0, 0]}
          polar={[-0.1, 0.1]}
          azimuth={[-0.1, 0.1]}
          config={{ mass: 1, tension: 170 }}
          snap={{ mass: 2, tension: 170 }}
        >
          <Doctor3DHead />
        </PresentationControls>
      </Canvas>
    </div>
  );
};

export default Doctor3DModel;
