"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

interface Globe3DProps {
  isDesktop: boolean;
  prefersReducedMotion: boolean;
  onWebGLError: () => void;
}

const GlobeSphere = ({ isDesktop, prefersReducedMotion }: { isDesktop: boolean; prefersReducedMotion: boolean }) => {
  const sphereRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  const [rotationSpeed] = useState(isDesktop ? 0.0003 : 0.0001);

  useFrame((state) => {
    if (prefersReducedMotion) return;
    if (sphereRef.current) {
      sphereRef.current.rotation.y += rotationSpeed * state.clock.getDelta() * 60;
    }
  });

  return (
    <group>
      <mesh ref={sphereRef} geometry={new THREE.SphereGeometry(1.5, isDesktop ? 64 : 32)}>
        <meshStandardMaterial
          color="#101113"
          roughness={0.7}
          metalness={0.2}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh geometry={new THREE.SphereGeometry(1.52, isDesktop ? 64 : 32)}>
        <meshBasicMaterial
          color="#C5A572"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
          wireframe
        />
      </mesh>
      {isDesktop && (
        <>
          <mesh geometry={new THREE.SphereGeometry(1.8, 32)}>
            <meshBasicMaterial
              color="#C5A572"
              transparent
              opacity={0.02}
              side={THREE.BackSide}
              wireframe
            />
          </mesh>
          <PointsLayer count={isDesktop ? 200 : 50} prefersReducedMotion={prefersReducedMotion} />
        </>
      )}
    </group>
  );
};

const PointsLayer = ({ count, prefersReducedMotion }: { count: number; prefersReducedMotion: boolean }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const buffer = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 1.5 + Math.random() * 0.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      buffer[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      buffer[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      buffer[i * 3 + 2] = radius * Math.cos(phi);
    }
    return buffer;
  }, [count]);

  useEffect(() => {
    if (pointsRef.current) {
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  }, [positions]);

  useFrame(() => {
    if (prefersReducedMotion) return;
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.0001;
      pointsRef.current.rotation.x += 0.00005;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#C5A572" size={0.02} transparent opacity={0.6} sizeAttenuation />
    </points>
  );
};

const ConnectionLines = ({ isDesktop }: { isDesktop: boolean }) => {
  const linesRef = useRef<THREE.LineSegments>(null);

  const positions = useMemo(() => {
    if (!isDesktop) return new Float32Array(300);
    const buffer = new Float32Array(300);
    const hubs = [
      [-1.2, 0.5, 0.8], [1.1, -0.3, 1.0], [0.3, 1.2, -0.5],
      [-0.8, -1.1, 0.6], [1.3, 0.7, -0.4], [-0.4, 0.2, -1.3],
    ];
    let idx = 0;
    for (let i = 0; i < hubs.length; i++) {
      for (let j = i + 1; j < hubs.length; j++) {
        if (idx + 6 < buffer.length) {
          buffer[idx++] = hubs[i][0];
          buffer[idx++] = hubs[i][1];
          buffer[idx++] = hubs[i][2];
          buffer[idx++] = hubs[j][0];
          buffer[idx++] = hubs[j][1];
          buffer[idx++] = hubs[j][2];
        }
      }
    }
    return buffer;
  }, [isDesktop]);

  useEffect(() => {
    if (!linesRef.current || !isDesktop) return;
    linesRef.current.geometry.attributes.position.needsUpdate = true;
    linesRef.current.geometry.setDrawRange(0, positions.length / 3);
  }, [isDesktop, positions]);

  if (!isDesktop) return null;

  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#C5A572" transparent opacity={0.15} linewidth={1} />
    </lineSegments>
  );
};

export function Globe3DCanvas({ isDesktop, prefersReducedMotion, onWebGLError }: Globe3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      onWebGLError();
    };
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.addEventListener("webglcontextlost", handleContextLost);
    }
    return () => {
      if (canvas) {
        canvas.removeEventListener("webglcontextlost", handleContextLost);
      }
    };
  }, [onWebGLError]);

  return (
    <Canvas
      ref={canvasRef}
      camera={{ position: [0, 0, 5], fov: 40 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      }}
    >
      <fog attach="fog" args={["#101113", 3, 15]} />
      <color attach="background" args={["#101113"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#C5A572" />
      <directionalLight position={[-5, -5, -5]} intensity={0.4} color="#F3F0E9" />
      <Stars radius={50} depth={100} count={isDesktop ? 3000 : 500} factor={4} saturation={0} />
      <GlobeSphere isDesktop={isDesktop} prefersReducedMotion={prefersReducedMotion} />
      <ConnectionLines isDesktop={isDesktop} />
      {!prefersReducedMotion && (
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.2} />
      )}
    </Canvas>
  );
}

export function Globe3D({ isDesktop, prefersReducedMotion, onWebGLError }: Globe3DProps) {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Globe3DCanvas isDesktop={isDesktop} prefersReducedMotion={prefersReducedMotion} onWebGLError={onWebGLError} />
    </div>
  );
}