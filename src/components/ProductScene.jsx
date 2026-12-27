import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

function JarModel({ tone = 'rose' }) {
  const group = useRef();
  const body = useRef();
  const lid = useRef();
  const colors = {
    rose: { body: '#d77fa7', lid: '#e8b4ca', label: '#fff0f5' },
    berry: { body: '#a63e79', lid: '#d58ab2', label: '#fff0f7' },
    cream: { body: '#d8b29b', lid: '#f1d9c9', label: '#fff5e9' }
  };
  const c = colors[tone] || colors.rose;
  useFrame((state, delta) => {
    if (!group.current) return;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointerX * 0.48 + Math.sin(state.clock.elapsedTime * 0.35) * 0.08, 4, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointerY * 0.16, 4, delta);
    group.current.position.y = Math.sin(state.clock.elapsedTime * 1.15) * 0.09;
    if (lid.current) lid.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.025;
  });
  return <group ref={group} rotation={[0.02, -0.2, 0]}>
    <mesh position={[0, -0.12, 0]} castShadow receiveShadow ref={body}>
      <cylinderGeometry args={[1.02, 0.92, 1.9, 96, 1, false]} />
      <meshPhysicalMaterial color={c.body} metalness={0.12} roughness={0.2} clearcoat={1} clearcoatRoughness={0.12} />
    </mesh>
    <mesh position={[0, -1.08, 0]} castShadow>
      <cylinderGeometry args={[0.93, 0.93, 0.12, 96]} />
      <meshStandardMaterial color="#9d5478" metalness={0.38} roughness={0.25} />
    </mesh>
    <group ref={lid} position={[0, 0.91, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[1.04, 1.04, 0.28, 96, 1]} />
        <meshPhysicalMaterial color={c.lid} metalness={0.72} roughness={0.19} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.145, 0]}>
        <cylinderGeometry args={[0.92, 0.92, 0.025, 96]} />
        <meshStandardMaterial color="#f9dce9" metalness={0.55} roughness={0.22} />
      </mesh>
    </group>
    <mesh position={[0, -0.1, 0.91]}>
      <planeGeometry args={[1.48, 0.78]} />
      <meshStandardMaterial color={c.label} roughness={0.42} />
    </mesh>
    <group position={[0, -0.08, 0.925]}>
      <mesh position={[0, 0.13, 0]}>
        <planeGeometry args={[1.24, 0.018]} />
        <meshBasicMaterial color="#b47a98" />
      </mesh>
      <mesh position={[0, -0.12, 0]}>
        <planeGeometry args={[1.22, 0.012]} />
        <meshBasicMaterial color="#b47a98" />
      </mesh>
    </group>
    <mesh position={[-0.58, 0.1, 0.76]} rotation={[0, -0.55, -0.12]}>
      <capsuleGeometry args={[0.055, 0.82, 8, 12]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.28} />
    </mesh>
    <mesh position={[0, -1.2, 0]} receiveShadow>
      <cylinderGeometry args={[0.78, 0.82, 0.08, 64]} />
      <meshStandardMaterial color="#d99ab8" metalness={0.4} roughness={0.28} />
    </mesh>
  </group>;
}

function Scene({ tone }) {
  return <>
    <ambientLight intensity={1.2} />
    <directionalLight position={[4, 6, 5]} intensity={2.4} castShadow />
    <pointLight position={[-4, 1, 3]} intensity={35} color="#ffc4df" />
    <pointLight position={[3, -2, -3]} intensity={22} color="#b86a9a" />
    <Float speed={1.4} rotationIntensity={0.12} floatIntensity={0.35}>
      <PresentationControls global config={{ mass: 2, tension: 180 }} snap={{ mass: 4, tension: 150 }} rotation={[0, -0.15, 0]} polar={[-0.25, 0.25]} azimuth={[-0.7, 0.7]}>
        <JarModel tone={tone} />
      </PresentationControls>
    </Float>
    <ContactShadows position={[0, -1.34, 0]} opacity={0.42} scale={4.5} blur={2.8} far={3} />
  </>;
}

export default function ProductScene({ tone = 'rose', small = false }) {
  return <div className={small ? 'real3d-product real3d-small' : 'real3d-product'}>
    <Canvas shadows dpr={[1, 1.7]} camera={{ position: [0, 0, small ? 5.5 : 5.1], fov: 36 }}>
      <color attach="background" args={['#000000']} />
      <Scene tone={tone} />
    </Canvas>
  </div>;
}
