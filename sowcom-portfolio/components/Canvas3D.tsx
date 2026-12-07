'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

function RotatingBox() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.001;
      meshRef.current.rotation.y += 0.002;
    }
  });

  const handleHover = () => {
    if (meshRef.current) {
      gsap.to(meshRef.current.scale, {
        x: 1.2,
        y: 1.2,
        z: 1.2,
        duration: 0.3,
        ease: 'power2.out',
      });
      setHovered(true);
    }
  };

  const handleUnhover = () => {
    if (meshRef.current) {
      gsap.to(meshRef.current.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
      setHovered(false);
    }
  };

  return (
    <mesh
      ref={meshRef}
      onPointerEnter={handleHover}
      onPointerLeave={handleUnhover}
      position={[0, 0, 0]}
    >
      <boxGeometry args={[2, 2, 2]} />
      <meshPhongMaterial
        color={hovered ? '#C42424' : '#9B1717'}
        emissive={hovered ? '#9B1717' : '#000000'}
        shininess={100}
      />
    </mesh>
  );
}

function FloatingTorus() {
  const meshRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);

  useFrame(() => {
    timeRef.current += 0.01;
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(timeRef.current) * 0.5;
      meshRef.current.rotation.x += 0.001;
      meshRef.current.rotation.z += 0.002;
    }
  });

  return (
    <mesh ref={meshRef} position={[-3, 0, 0]}>
      <torusGeometry args={[1, 0.4, 16, 32]} />
      <meshPhongMaterial
        color="#C42424"
        emissive="#6B1010"
        wireframe={false}
        shininess={50}
      />
    </mesh>
  );
}

function Octahedron() {
  const meshRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);

  useFrame(() => {
    timeRef.current += 0.008;
    if (meshRef.current) {
      meshRef.current.position.y = Math.cos(timeRef.current) * 0.6;
      meshRef.current.rotation.x += 0.001;
      meshRef.current.rotation.y += 0.0015;
    }
  });

  return (
    <mesh ref={meshRef} position={[3, 0, 0]}>
      <octahedronGeometry args={[1, 0]} />
      <meshPhongMaterial
        color="#C42424"
        emissive="#6B1010"
        wireframe={false}
        shininess={50}
      />
    </mesh>
  );
}

export default function Canvas3D() {
  return (
    <Canvas
      style={{ width: '100%', height: '400px' }}
      camera={{ position: [0, 0, 6], fov: 75 }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, 10]} intensity={0.4} color="#C42424" />

      <RotatingBox />
      <FloatingTorus />
      <Octahedron />
    </Canvas>
  );
}
