"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, Line, Sphere, OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import { skillCategories } from "@/data/skills-constellation";

interface NodeData {
  id: string;
  name: string;
  category: string;
  color: string;
  pos: THREE.Vector3;
}

function SkillNode({ node, isHovered, onHover }: {
  node: NodeData;
  isHovered: boolean;
  onHover: (id: string | null) => void
}) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.position.y = Math.sin(t + node.pos.x) * 0.1;
  });

  return (
    <group position={node.pos}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sphere
          ref={meshRef}
          args={[0.12, 16, 16]}
          onPointerOver={(e) => { e.stopPropagation(); onHover(node.id); }}
          onPointerOut={() => onHover(null)}
        >
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={isHovered ? 2 : 0.5}
            roughness={0}
            metalness={1}
          />
        </Sphere>
      </Float>
      <Text
        position={[0, 0.35, 0]}
        fontSize={0.18}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.01}
        outlineColor="#000000"
      >
        {node.name}
      </Text>
    </group>
  );
}

function Constellation() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes = useMemo(() => {
    const allNodes: NodeData[] = [];
    skillCategories.forEach((cat, catIdx) => {
      const angle = (catIdx / skillCategories.length) * Math.PI * 2;
      const radius = 4.5;
      const centerX = Math.cos(angle) * radius;
      const centerZ = Math.sin(angle) * radius;

      cat.skills.forEach((skill, skillIdx) => {
        const offsetAngle = (skillIdx / cat.skills.length) * Math.PI * 2;
        const offsetRadius = 1.2;
        allNodes.push({
          id: `${cat.name}-${skill}`,
          name: skill,
          category: cat.name,
          color: cat.color,
          pos: new THREE.Vector3(
            centerX + Math.cos(offsetAngle) * offsetRadius,
            (Math.random() - 0.5) * 2.5,
            centerZ + Math.sin(offsetAngle) * offsetRadius
          )
        });
      });
    });
    return allNodes;
  }, []);

  const connections = useMemo(() => {
    const lines: [THREE.Vector3, THREE.Vector3, string, string][] = [];
    skillCategories.forEach(cat => {
      const catNodes = nodes.filter(n => n.category === cat.name);
      for (let i = 0; i < catNodes.length; i++) {
        for (let j = i + 1; j < catNodes.length; j++) {
          lines.push([catNodes[i].pos, catNodes[j].pos, cat.color, cat.name]);
        }
      }
    });
    return lines;
  }, [nodes]);

  const activeCategory = hoveredNode ? nodes.find(n => n.id === hoveredNode)?.category : null;

  return (
    <>
      {nodes.map(node => (
        <SkillNode
          key={node.id}
          node={node}
          isHovered={hoveredNode === node.id || activeCategory === node.category}
          onHover={setHoveredNode}
        />
      ))}
      {connections.map((line, i) => (
        <Line
          key={i}
          points={[line[0], line[1]]}
          color={line[2]}
          lineWidth={0.5}
          transparent
          opacity={activeCategory === line[3] ? 0.5 : 0.08}
        />
      ))}
    </>
  );
}

export function SkillsConstellation() {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!mounted) return <div className="h-[500px] w-full bg-background" />;

  if (isMobile) {
    return (
      <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto px-4">
        {skillCategories.map(cat => (
          <div key={cat.name} className="p-6 rounded-2xl border border-white/5 bg-white/5">
            <h3 className="text-sm font-mono font-bold uppercase tracking-widest mb-4" style={{ color: cat.color }}>
              {cat.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map(skill => (
                <span key={skill} className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs text-text-secondary">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="h-[600px] w-full relative cursor-grab active:cursor-grabbing overflow-hidden rounded-3xl border border-white/5 bg-surface/30 backdrop-blur-sm">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <color attach="background" args={["#080B14"]} />
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#8B5CF6" />
        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#5EEAD4" />
        <Stars radius={100} depth={50} count={3000} factor={4} fade speed={1} />
        <Constellation />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.4} />
      </Canvas>
      <div className="absolute bottom-6 right-8 pointer-events-none text-right">
        <p className="text-[10px] text-text-muted font-mono uppercase tracking-[0.2em] mb-1">Interactive Ecosystem</p>
        <p className="text-[9px] text-text-muted/40 font-mono uppercase">Drag to Rotate • Hover Clusters</p>
      </div>
    </div>
  );
}
