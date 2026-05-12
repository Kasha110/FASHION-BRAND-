'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleFieldProps {
  count?: number;
}

export function ParticleField({ count = 5000 }: ParticleFieldProps) {
  const points = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const electric = new THREE.Color('#6C3BFF');
    const neon = new THREE.Color('#00F5FF');
    const white = new THREE.Color('#E8E8F0');

    for (let i = 0; i < count; i++) {
      // Galactic spiral distribution
      const angle = (i / count) * Math.PI * 8;
      const radius = Math.sqrt(i / count) * 15;
      const armOffset = (i % 2 === 0 ? 1 : -1) * (Math.random() * 2);

      positions[i * 3] = Math.cos(angle) * radius + armOffset;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      positions[i * 3 + 2] = Math.sin(angle) * radius + armOffset;

      // Color based on distance from center
      const dist = radius / 15;
      const color = dist < 0.3 ? white : dist < 0.6 ? neon : electric;
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    return [positions, colors];
  }, [count]);

  useFrame((_, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
