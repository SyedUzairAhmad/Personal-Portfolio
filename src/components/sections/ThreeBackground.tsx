import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ThreeBackground: React.FC = () => {
  const ref = useRef<THREE.Points>(null);
  
  // Generate random points for the particle field
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(2000 * 3);
    const colors = new Float32Array(2000 * 3);
    
    for (let i = 0; i < 2000; i++) {
      // Random positions in a sphere
      const r = Math.random() * 10 + 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      
      // Colors (cyan to purple gradient)
      const t = Math.random();
      colors[i * 3] = 0.06 + t * 0.5; // R
      colors[i * 3 + 1] = 0.71 + t * 0.2; // G  
      colors[i * 3 + 2] = 0.83 + t * 0.4; // B
    }
    
    return [positions, colors];
  }, []);

  // Animate the particle field
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
      ref.current.rotation.y = state.clock.elapsedTime * 0.05;
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <group>
      {/* Ambient light */}
      <ambientLight intensity={0.5} />
      
      {/* Point light */}
      <pointLight position={[10, 10, 10]} intensity={1} />
      
      {/* Particle field */}
      <Points ref={ref} positions={positions} colors={colors}>
        <PointMaterial
          transparent
          size={0.05}
          sizeAttenuation
          depthWrite={false}
          vertexColors
          blending={THREE.AdditiveBlending}
        />
      </Points>
      
      {/* Floating wireframe sphere */}
      <WireframeSphere />
      
      {/* Floating geometric shapes */}
      <FloatingShapes />
    </group>
  );
};

const WireframeSphere: React.FC = () => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.2;
      ref.current.rotation.y = state.clock.elapsedTime * 0.3;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
    }
  });

  return (
    <mesh ref={ref} position={[2, 0, -2]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial
        color="#06b6d4"
        wireframe
        transparent
        opacity={0.3}
      />
    </mesh>
  );
};

const FloatingShapes: React.FC = () => {
  const shapes = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
      ] as [number, number, number],
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI] as [number, number, number],
      scale: 0.2 + Math.random() * 0.3,
    }));
  }, []);

  return (
    <>
      {shapes.map((shape) => (
        <FloatingShape
          key={shape.id}
          position={shape.position}
          rotation={shape.rotation}
          scale={shape.scale}
          delay={shape.id * 0.2}
        />
      ))}
    </>
  );
};

interface FloatingShapeProps {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  delay: number;
}

const FloatingShape: React.FC<FloatingShapeProps> = ({ position, rotation, scale, delay }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = rotation[0] + state.clock.elapsedTime * 0.1;
      ref.current.rotation.y = rotation[1] + state.clock.elapsedTime * 0.15;
      ref.current.rotation.z = rotation[2] + state.clock.elapsedTime * 0.05;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.3 + delay) * 0.5;
    }
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <octahedronGeometry args={[1]} />
      <meshBasicMaterial
        color="#8b5cf6"
        wireframe
        transparent
        opacity={0.4}
      />
    </mesh>
  );
};

export default ThreeBackground;