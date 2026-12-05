"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

interface Automotive3DProps {
  isDesktop: boolean;
  prefersReducedMotion: boolean;
  onWebGLError: () => void;
}

const CarBody = ({ isDesktop, prefersReducedMotion }: { isDesktop: boolean; prefersReducedMotion: boolean }) => {
  const groupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const [rotationSpeed] = useState(isDesktop ? 0.0002 : 0.00008);

  useFrame((state) => {
    if (prefersReducedMotion) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += rotationSpeed * state.clock.getDelta() * 60;
    }
  });

  const carColor = new THREE.Color("#C5A572");
  const darkColor = new THREE.Color("#101113");
  const accentColor = new THREE.Color("#F3F0E9");

  return (
    <group ref={groupRef}>
      {/* Main body */}
      <mesh
        geometry={new THREE.BoxGeometry(isDesktop ? 3.2 : 2.4, isDesktop ? 1.0 : 0.75, isDesktop ? 1.6 : 1.2)}
        position={[0, 0.3, 0]}
      >
        <meshStandardMaterial
          color={carColor}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Cabin/roof */}
      <mesh
        geometry={new THREE.BoxGeometry(isDesktop ? 2.0 : 1.5, isDesktop ? 0.7 : 0.5, isDesktop ? 1.3 : 1.0)}
        position={[0, 1.0, -0.1]}
      >
        <meshStandardMaterial
          color={darkColor}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Hood */}
      <mesh
        geometry={new THREE.BoxGeometry(isDesktop ? 1.2 : 0.9, isDesktop ? 0.3 : 0.2, isDesktop ? 1.5 : 1.1)}
        position={[0, 0.45, 1.25]}
      >
        <meshStandardMaterial
          color={carColor}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Rear deck */}
      <mesh
        geometry={new THREE.BoxGeometry(isDesktop ? 1.2 : 0.9, isDesktop ? 0.3 : 0.2, isDesktop ? 1.2 : 0.9)}
        position={[0, 0.45, -1.15]}
      >
        <meshStandardMaterial
          color={carColor}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Wheels - front right */}
      <Wheel
        position={[1.2, -0.2, 1.0]}
        isDesktop={isDesktop}
        prefersReducedMotion={prefersReducedMotion}
      />
      {/* Wheels - front left */}
      <Wheel
        position={[-1.2, -0.2, 1.0]}
        isDesktop={isDesktop}
        prefersReducedMotion={prefersReducedMotion}
      />
      {/* Wheels - rear right */}
      <Wheel
        position={[1.2, -0.2, -1.0]}
        isDesktop={isDesktop}
        prefersReducedMotion={prefersReducedMotion}
      />
      {/* Wheels - rear left */}
      <Wheel
        position={[-1.2, -0.2, -1.0]}
        isDesktop={isDesktop}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Window frames */}
      <mesh
        geometry={new THREE.BoxGeometry(isDesktop ? 2.02 : 1.52, isDesktop ? 0.72 : 0.52, isDesktop ? 1.32 : 1.02)}
        position={[0, 1.0, -0.1]}
      >
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={0.15}
          side={THREE.BackSide}
          wireframe
        />
      </mesh>

      {/* Headlights */}
      <Headlight position={[1.1, 0.35, 1.55]} isDesktop={isDesktop} />
      <Headlight position={[-1.1, 0.35, 1.55]} isDesktop={isDesktop} />
      {/* Taillights */}
      <Taillight position={[0.8, 0.35, -1.45]} isDesktop={isDesktop} />
      <Taillight position={[-0.8, 0.35, -1.45]} isDesktop={isDesktop} />

      {/* Subtle glow particles around the car */}
      {isDesktop && <CarAura count={isDesktop ? 150 : 40} prefersReducedMotion={prefersReducedMotion} />}
    </group>
  );
};

const Wheel = ({
  position,
  isDesktop,
  prefersReducedMotion,
}: { position: [number, number, number]; isDesktop: boolean; prefersReducedMotion: boolean }) => {
  const wheelRef = useRef<THREE.Mesh>(null);
  const radius = isDesktop ? 0.45 : 0.35;
  const thickness = isDesktop ? 0.18 : 0.14;

  useFrame((state) => {
    if (prefersReducedMotion) return;
    if (wheelRef.current) {
      wheelRef.current.rotation.x += 0.02 * state.clock.getDelta() * 60;
    }
  });

  return (
    <group position={position}>
      {/* Tire */}
      <mesh ref={wheelRef} geometry={new THREE.CylinderGeometry(radius, radius, thickness, isDesktop ? 24 : 16, 1, true)}>
        <meshStandardMaterial color="#0A0A0A" roughness={0.9} metalness={0.1} />
      </mesh>
      {/* Rim */}
      <mesh geometry={new THREE.CylinderGeometry(radius * 0.65, radius * 0.65, thickness + 0.02, isDesktop ? 12 : 8, 1, true)}>
        <meshStandardMaterial color="#C5A572" roughness={0.2} metalness={0.8} />
      </mesh>
      {/* Brake caliper hint */}
      <mesh geometry={new THREE.BoxGeometry(thickness * 1.5, radius * 0.5, radius * 0.5)}>
        <meshStandardMaterial color="#C5A572" roughness={0.3} metalness={0.6} />
      </mesh>
    </group>
  );
};

const Headlight = ({ position, isDesktop }: { position: [number, number, number]; isDesktop: boolean }) => {
  const size = isDesktop ? 0.18 : 0.14;
  return (
    <group position={position}>
      <mesh geometry={new THREE.SphereGeometry(size, 16, 16)}>
        <meshBasicMaterial color="#FFF8E7" transparent opacity={0.9} />
      </mesh>
      <mesh geometry={new THREE.SphereGeometry(size * 1.5, 16, 16)}>
        <meshBasicMaterial color="#FFF8E7" transparent opacity={0.1} />
      </mesh>
    </group>
  );
};

const Taillight = ({ position, isDesktop }: { position: [number, number, number]; isDesktop: boolean }) => {
  const size = isDesktop ? 0.15 : 0.12;
  return (
    <group position={position}>
      <mesh geometry={new THREE.SphereGeometry(size, 16, 16)}>
        <meshBasicMaterial color="#FF3333" transparent opacity={0.9} />
      </mesh>
      <mesh geometry={new THREE.SphereGeometry(size * 1.5, 16, 16)}>
        <meshBasicMaterial color="#FF3333" transparent opacity={0.1} />
      </mesh>
    </group>
  );
};

const CarAura = ({ count, prefersReducedMotion }: { count: number; prefersReducedMotion: boolean }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const buffer = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.0 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      buffer[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      buffer[i * 3 + 1] = (Math.random() - 0.5) * 2.0;
      buffer[i * 3 + 2] = radius * Math.cos(phi) * Math.sin(theta);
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
      pointsRef.current.rotation.y += 0.00005;
      pointsRef.current.rotation.x += 0.00002;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#C5A572" size={0.03} transparent opacity={0.4} sizeAttenuation />
    </points>
  );
};

const GroundPlane = ({ isDesktop }: { isDesktop: boolean }) => {
  return (
    <mesh
      geometry={new THREE.CircleGeometry(isDesktop ? 8 : 5, 64)}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.5, 0]}
    >
      <meshStandardMaterial
        color="#101113"
        roughness={0.8}
        metalness={0.1}
        transparent
        opacity={0.6}
      />
    </mesh>
  );
};

const AmbientParticles = ({ isDesktop, prefersReducedMotion }: { isDesktop: boolean; prefersReducedMotion: boolean }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const buffer = new Float32Array((isDesktop ? 2000 : 400) * 3);
    for (let i = 0; i < (isDesktop ? 2000 : 400); i++) {
      const radius = 5 + Math.random() * 15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      buffer[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      buffer[i * 3 + 1] = (Math.random() - 0.5) * 10;
      buffer[i * 3 + 2] = radius * Math.cos(phi) * Math.sin(theta);
    }
    return buffer;
  }, [isDesktop]);

  useEffect(() => {
    if (pointsRef.current) {
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  }, [positions]);

  useFrame(() => {
    if (prefersReducedMotion) return;
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.00001;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#C5A572" size={0.02} transparent opacity={0.15} sizeAttenuation />
    </points>
  );
};

export function Automotive3DCanvas({ isDesktop, prefersReducedMotion, onWebGLError }: Automotive3DProps) {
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
      camera={{ position: [0, 2, 6], fov: 35 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      }}
    >
      <fog attach="fog" args={["#101113", 5, 25]} />
      <color attach="background" args={["#101113"]} />
      <ambientLight intensity={0.5} color="#F3F0E9" />
      <directionalLight position={[8, 10, 5]} intensity={1.2} color="#FFF8E7" castShadow />
      <directionalLight position={[-5, 5, -8]} intensity={0.6} color="#C5A572" />
      <directionalLight position={[0, -5, 0]} intensity={0.3} color="#101113" />
      <Stars radius={60} depth={100} count={isDesktop ? 2000 : 300} factor={4} saturation={0} />
      <GroundPlane isDesktop={isDesktop} />
      <CarBody isDesktop={isDesktop} prefersReducedMotion={prefersReducedMotion} />
      <AmbientParticles isDesktop={isDesktop} prefersReducedMotion={prefersReducedMotion} />
      {!prefersReducedMotion && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.3}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.8}
        />
      )}
    </Canvas>
  );
}

export function Automotive3D({ isDesktop, prefersReducedMotion, onWebGLError }: Automotive3DProps) {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Automotive3DCanvas isDesktop={isDesktop} prefersReducedMotion={prefersReducedMotion} onWebGLError={onWebGLError} />
    </div>
  );
}