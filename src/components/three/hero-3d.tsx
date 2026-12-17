"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  MeshDistortMaterial,
  Float,
  PointMaterial,
} from "@react-three/drei";
import * as THREE from "three";

// Responsive composition: the 3D sits offset to the right on desktop and
// shrinks / moves up into a corner on small screens so it never clips the
// centered hero text and CTAs.
function useComposition() {
  const size = useThree((s) => s.size);
  const mobile = size.width < 640;
  const tablet = !mobile && size.width < 1024;
  return {
    scale: mobile ? 0.42 : tablet ? 0.72 : 1,
    position: (mobile ? [1.15, 1.35, -1.2] : tablet ? [1.1, 0.4, 0] : [1.7, 0.1, 0]) as [
      number,
      number,
      number,
    ],
    opacity: mobile ? 0.3 : 0.5,
    mobile,
  };
}

export function Hero3D() {
  const groupRef = useRef<THREE.Group>(null!); // entrance scale + parallax
  const sceneRef = useRef<THREE.Group>(null!); // responsive scale + offset
  const meshRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const { mouse } = useThree();
  const [entered, setEntered] = useState(false);
  const comp = useComposition();

  // Trigger entrance animation on mount
  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Re-map the responsive transform when the viewport bucket changes
  useEffect(() => {
    sceneRef.current?.scale.setScalar(comp.scale);
    sceneRef.current?.position.set(...comp.position);
  }, [comp.scale, comp.position]);

  // Memoized particle positions
  const particlePositions = useMemo(() => {
    const positions = new Float32Array(150 * 3);
    for (let i = 0; i < 150; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Smooth mouse-responsive parallax + entrance scale on the outer group
    if (groupRef.current) {
      const targetX = mouse.y * 0.3;
      const targetY = mouse.x * 0.5;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.05
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.05
      );

      if (entered) {
        groupRef.current.scale.setScalar(
          THREE.MathUtils.lerp(groupRef.current.scale.x, 1, 0.03)
        );
      }
    }

    // Idle rotation for centerpiece
    if (meshRef.current) {
      meshRef.current.rotation.z = t * 0.15;
      meshRef.current.rotation.x = t * 0.08;
    }

    // Rotating ring
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.2;
      ringRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    }
  });

  return (
    <group ref={groupRef} scale={0}>
      <group ref={sceneRef}>
        {/* Main distorted icosahedron centerpiece */}
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
          <mesh ref={meshRef}>
            <icosahedronGeometry args={[1.15, 24]} />
            <MeshDistortMaterial
              color="#8B5CF6"
              attach="material"
              distort={0.35}
              speed={1.5}
              roughness={0.1}
              metalness={0.95}
              emissive="#4c1d95"
              emissiveIntensity={0.6}
              clearcoat={1}
              clearcoatRoughness={0.1}
            />
          </mesh>
        </Float>

        {/* Elegant outer ring */}
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
          <mesh ref={ringRef} position={[0, 0, -0.4]}>
            <torusGeometry args={[1.7, 0.06, 32, 100]} />
            <meshStandardMaterial
              color="#5EEAD4"
              transparent
              opacity={comp.opacity}
              metalness={0.9}
              roughness={0.1}
              emissive="#5EEAD4"
              emissiveIntensity={0.3}
            />
          </mesh>
        </Float>

        {/* Inner glow sphere */}
        <mesh position={[0, 0, 0.25]}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial
            color="#5EEAD4"
            transparent
            opacity={0.8}
            metalness={0.8}
            roughness={0.05}
            emissive="#5EEAD4"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Atmospheric particles */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particlePositions, 3]}
            />
          </bufferGeometry>
          <PointMaterial
            color="#8B5CF6"
            size={0.04}
            sizeAttenuation
            transparent
            opacity={0.3}
          />
        </points>

        {/* Lighting */}
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#5EEAD4" />
        <pointLight position={[-5, -5, 5]} intensity={1.5} color="#8B5CF6" />
        <pointLight position={[0, 5, -5]} intensity={1} color="#60A5FA" />
        <ambientLight intensity={0.15} />
      </group>
    </group>
  );
}
