import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import PortfolioWebsite from './PortfolioWebsite';

// The 3D Workspace Scene Objects
function WorkspaceScene() {
  const groupRef = useRef();
  const monitorLightRef = useRef();

  return (
    <group ref={groupRef} position={[0, -0.4, 0]} rotation={[0, THREE.MathUtils.degToRad(-15), 0]}>
      {/* --- DESK SURFACE (Minimalist warm ivory/white textured desk) --- */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[4.2, 0.08, 2.2]} />
        <meshStandardMaterial color="#F7F3EB" roughness={0.25} metalness={0.05} />
      </mesh>
      
      {/* Desk Bevel / Edge trim in silver-champagne */}
      <mesh position={[0, -0.09, 0]}>
        <boxGeometry args={[4.22, 0.02, 2.22]} />
        <meshStandardMaterial color="#D8D0C3" roughness={0.3} metalness={0.6} />
      </mesh>

      {/* Desk Legs (Sleek brushed silver/aluminum) */}
      <mesh position={[-1.9, -1.2, -0.8]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 2.3, 16]} />
        <meshStandardMaterial color="#C4BCB0" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[1.9, -1.2, -0.8]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 2.3, 16]} />
        <meshStandardMaterial color="#C4BCB0" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[-1.9, -1.2, 0.8]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 2.3, 16]} />
        <meshStandardMaterial color="#C4BCB0" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[1.9, -1.2, 0.8]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 2.3, 16]} />
        <meshStandardMaterial color="#C4BCB0" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* --- DESK MAT (Soft Ivory leather pad) --- */}
      <mesh position={[0, 0.001, 0.15]} receiveShadow>
        <boxGeometry args={[2.5, 0.005, 1.1]} />
        <meshStandardMaterial color="#EFE9DE" roughness={0.7} />
      </mesh>

      {/* --- COMPUTER MONITOR --- */}
      <group position={[0, 0.72, -0.35]}>
        {/* Monitor Base (Brushed silver aluminum) */}
        <mesh position={[0, -0.71, 0.05]} castShadow receiveShadow>
          <cylinderGeometry args={[0.26, 0.28, 0.02, 32]} />
          <meshStandardMaterial color="#DCD5C9" metalness={0.85} roughness={0.25} />
        </mesh>

        {/* Monitor Stand Stem */}
        <mesh position={[0, -0.38, 0]} castShadow>
          <cylinderGeometry args={[0.035, 0.045, 0.65, 16]} />
          <meshStandardMaterial color="#D2CAC0" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Monitor Hinge / Back mount */}
        <mesh position={[0, -0.05, -0.06]}>
          <boxGeometry args={[0.15, 0.15, 0.08]} />
          <meshStandardMaterial color="#C0B8AD" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Monitor Enclosure / Bezel Frame */}
        <mesh position={[0, 0.25, -0.02]} castShadow>
          <boxGeometry args={[2.3, 1.34, 0.04]} />
          <meshStandardMaterial color="#E2DBD0" metalness={0.7} roughness={0.25} />
        </mesh>

        {/* Inner Bezel Border */}
        <mesh position={[0, 0.25, 0.002]}>
          <boxGeometry args={[2.22, 1.26, 0.002]} />
          <meshStandardMaterial color="#1F1D1B" roughness={0.8} />
        </mesh>

        {/* ACTUAL FUNCTIONAL REAL-TIME PORTFOLIO ON MONITOR (Original experience restored) */}
        <Html
          transform
          occlude="blended"
          position={[0, 0.25, 0.006]}
          distanceFactor={1.42}
          className="pointer-events-none rounded-lg shadow-inner overflow-hidden"
          style={{
            width: '940px',
            height: '535px',
            background: '#130D12',
            boxShadow: '0 0 20px rgba(0,0,0,0.2)'
          }}
        >
          <PortfolioWebsite isEmbeddedInMonitor={true} />
        </Html>

        {/* Subtle ambient monitor glow */}
        <pointLight
          ref={monitorLightRef}
          position={[0, 0.3, 0.2]}
          intensity={0.4}
          color="#A85D78"
          distance={1.6}
        />
      </group>

      {/* --- MINIMAL KEYBOARD --- */}
      <group position={[0, 0.02, 0.38]}>
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.78, 0.015, 0.28]} />
          <meshStandardMaterial color="#EAE4DA" metalness={0.65} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.01, 0]}>
          <boxGeometry args={[0.74, 0.006, 0.25]} />
          <meshStandardMaterial color="#FAF7F2" roughness={0.4} />
        </mesh>
      </group>

      {/* --- MINIMAL MOUSE --- */}
      <group position={[0.62, 0.02, 0.38]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.13, 0.022, 0.22]} />
          <meshStandardMaterial color="#EAE5DB" metalness={0.4} roughness={0.3} />
        </mesh>
      </group>

      {/* --- STUDIO ACCESSORIES --- */}
      {/* Ceramic Coffee Mug */}
      <group position={[-0.85, 0.08, 0.22]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.07, 0.06, 0.16, 24]} />
          <meshStandardMaterial color="#FAF8F5" roughness={0.15} />
        </mesh>
        <mesh position={[0, 0.065, 0]}>
          <cylinderGeometry args={[0.065, 0.065, 0.01, 16]} />
          <meshStandardMaterial color="#4A3423" roughness={0.4} />
        </mesh>
      </group>

      {/* Minimalist Desk Plant */}
      <group position={[1.35, 0.15, -0.3]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.14, 0.1, 0.26, 24]} />
          <meshStandardMaterial color="#ECE4D8" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.22, 0]} castShadow>
          <sphereGeometry args={[0.15, 12, 12]} />
          <meshStandardMaterial color="#88987E" roughness={0.7} />
        </mesh>
      </group>

      {/* Modern Aluminum Designer Desk Lamp */}
      <group position={[-1.4, 0.45, -0.35]}>
        <mesh position={[0, -0.44, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.18, 0.02, 24]} />
          <meshStandardMaterial color="#C8BFB2" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.8, 16]} />
          <meshStandardMaterial color="#C8BFB2" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0.15, 0.38, 0.1]} rotation={[0.4, 0, -0.5]}>
          <cylinderGeometry args={[0.05, 0.12, 0.2, 16]} />
          <meshStandardMaterial color="#DBD3C7" metalness={0.7} roughness={0.3} />
        </mesh>
        <pointLight position={[0.2, 0.3, 0.15]} intensity={0.5} color="#FFF8EE" distance={1.8} />
      </group>

      {/* Notebook & Stylus */}
      <group position={[-0.75, 0.02, 0.6]}>
        <mesh rotation={[0, 0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.3, 0.015, 0.42]} />
          <meshStandardMaterial color="#302C27" roughness={0.6} />
        </mesh>
        <mesh position={[0.18, 0.012, 0]} rotation={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.007, 0.007, 0.32, 12]} />
          <meshStandardMaterial color="#D1C7BA" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Soft Contact Shadows on ground */}
      <ContactShadows
        position={[0, -0.045, 0]}
        opacity={0.35}
        scale={4.5}
        blur={1.8}
        far={1.2}
      />
    </group>
  );
}

// Original Automatic Camera Choreography:
// Begins at full workspace overview, smoothly accelerates right through the monitor screen into full portfolio
function AutoZoomCamera({ onTransitionDone }) {
  const startTime = useRef(null);

  useFrame((state) => {
    const { camera, clock } = state;

    if (!startTime.current) {
      startTime.current = clock.getElapsedTime();
    }

    const elapsed = clock.getElapsedTime() - startTime.current;

    // Phase 1 (0 to 0.7s): Brief cinematic view of the whole 3D developer workspace
    // Phase 2 (0.7s+): Camera glides automatically towards and through the monitor
    if (elapsed > 0.6) {
      camera.position.lerp(new THREE.Vector3(0, 0.42, 0.32), 0.052);
      camera.lookAt(0, 0.40, -0.35);

      // Trigger seamless entrance once camera reaches monitor
      if (camera.position.z < 0.48) {
        onTransitionDone();
      }
    } else {
      camera.position.lerp(new THREE.Vector3(0, 1.25, 4.0), 0.03);
      camera.lookAt(0, 0.48, -0.35);
    }
  });

  return null;
}

export default function Workspace3D({ onTransitionDone }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="w-full h-full relative select-none">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 1.4, 4.3], fov: isMobile ? 55 : 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#F5EFE6']} />

        {/* Ambient Lighting for warm ivory mood */}
        <ambientLight intensity={0.75} color="#FFFDF9" />
        
        {/* Key Studio Light */}
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.2}
          color="#FFF9F0"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        {/* Fill Studio Light */}
        <directionalLight
          position={[-4, 3, 2]}
          intensity={0.6}
          color="#EFE8DD"
        />

        {/* Original automatic camera glide straight into monitor */}
        <AutoZoomCamera onTransitionDone={onTransitionDone} />

        <WorkspaceScene />
      </Canvas>
    </div>
  );
}
