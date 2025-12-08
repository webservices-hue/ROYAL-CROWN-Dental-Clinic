import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Environment, Sparkles, ContactShadows, SpotLight, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const RealisticMolar = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Subtle organic movement
      groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.15;
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.05;
    }
  });

  // Premium Enamel Material - mimicking ceramic/tooth structure
  const enamelMaterial = new THREE.MeshPhysicalMaterial({
    color: '#fffff0', // Slightly warm white
    roughness: 0.15,
    metalness: 0.0,
    transmission: 0.3, // Slight translucency like real teeth
    thickness: 2,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    ior: 1.5,
    reflectivity: 0.5,
    sheen: 0.2,
  });

  return (
    <group ref={groupRef} scale={2}>
      {/* CROWN SECTION */}
      <group position={[0, 0.6, 0]}>
        {/* Main Crown Body - Rounded Box for organic squarish shape of a molar */}
        <RoundedBox args={[1.4, 0.9, 1.4]} radius={0.4} smoothness={4} material={enamelMaterial} castShadow receiveShadow />
        
        {/* Cusps - The bumps on top of the tooth */}
        <group position={[0, 0.4, 0]}>
             <mesh position={[-0.4, 0, -0.4]} material={enamelMaterial} scale={[0.6, 0.5, 0.6]}>
                 <sphereGeometry args={[1, 16, 16]} />
             </mesh>
             <mesh position={[0.4, 0, -0.4]} material={enamelMaterial} scale={[0.65, 0.55, 0.65]}>
                 <sphereGeometry args={[1, 16, 16]} />
             </mesh>
             <mesh position={[-0.4, 0, 0.4]} material={enamelMaterial} scale={[0.6, 0.5, 0.6]}>
                 <sphereGeometry args={[1, 16, 16]} />
             </mesh>
             <mesh position={[0.4, 0, 0.4]} material={enamelMaterial} scale={[0.62, 0.52, 0.62]}>
                 <sphereGeometry args={[1, 16, 16]} />
             </mesh>
        </group>
      </group>

      {/* ROOTS SECTION */}
      <group position={[0, -0.2, 0]}>
         {/* Mesial Root (Front) */}
         <mesh position={[-0.35, -0.8, 0]} rotation={[0, 0, 0.1]} material={enamelMaterial} castShadow>
            <cylinderGeometry args={[0.35, 0.1, 1.6, 32]} />
         </mesh>
         <mesh position={[-0.45, -1.6, 0]} material={enamelMaterial}>
            <sphereGeometry args={[0.1, 16, 16]} />
         </mesh>

         {/* Distal Root (Back) */}
         <mesh position={[0.35, -0.8, 0]} rotation={[0, 0, -0.1]} material={enamelMaterial} castShadow>
            <cylinderGeometry args={[0.35, 0.1, 1.6, 32]} />
         </mesh>
         <mesh position={[0.45, -1.6, 0]} material={enamelMaterial}>
            <sphereGeometry args={[0.1, 16, 16]} />
         </mesh>
         
         {/* Root Junction smoothing */}
         <mesh position={[0, -0.2, 0]} scale={[0.8, 0.5, 0.8]} material={enamelMaterial}>
             <sphereGeometry args={[1, 16, 16]} />
         </mesh>
      </group>

      {/* Ambient Particles */}
      <Sparkles count={40} scale={4} size={4} speed={0.4} opacity={0.4} color="#22d3ee" position={[0,0,0]} />
    </group>
  );
};

const ThreeScene = () => {
  return (
    <div className="w-full h-full min-h-[600px] relative cursor-move">
      <Canvas shadows camera={{ position: [0, 1, 5], fov: 50 }} dpr={[1, 2]}>
        {/* Studio Lighting */}
        <ambientLight intensity={0.6} />
        <SpotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={1.5} castShadow />
        <pointLight position={[-10, 0, -10]} intensity={1} color="#22d3ee" /> {/* Cyan Tint */}
        <pointLight position={[10, -5, 5]} intensity={1} color="#d4af37" /> {/* Gold Tint */}
        <Environment preset="city" />
        
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
          <RealisticMolar />
        </Float>

        <ContactShadows position={[0, -3, 0]} opacity={0.4} scale={10} blur={2.5} far={4} color="#000000" />
        
        <OrbitControls 
            enableZoom={false} 
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.5}
            autoRotate
            autoRotateSpeed={1.5}
        />
      </Canvas>
    </div>
  );
};

export default ThreeScene;