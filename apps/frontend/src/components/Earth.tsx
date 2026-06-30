import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { Mesh } from "three";

// ⚡ Bolt: Pre-allocate a single geometry instance to reuse across multiple meshes.
// This reduces memory usage and instantiation time compared to using individual <Sphere> components.
const baseSphereGeometry = new THREE.SphereGeometry(1, 64, 64);

export function Earth() {
  const cloudRef = useRef<Mesh>(null);

  const [dayMap, cloudMap] = useTexture([
    "/textures/2k_earth_daymap.jpg",
    "/textures/2k_earth_clouds.jpg",
  ]);

  useFrame((_, delta) => {
    if (cloudRef.current) {
      cloudRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <group>
      {/* Earth surface */}
      <mesh geometry={baseSphereGeometry} renderOrder={0} scale={1}>
        <meshStandardMaterial
          map={dayMap}
          metalness={0.1}
          roughness={0.7}
          emissive="#000510"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Cloud layer */}
      <mesh ref={cloudRef} geometry={baseSphereGeometry} renderOrder={1} scale={1.005}>
        <meshStandardMaterial
          map={cloudMap}
          transparent
          opacity={0.3}
          depthWrite={false}
          depthTest={true}
        />
      </mesh>

      {/* Inner atmosphere — tight crisp rim */}
      <mesh geometry={baseSphereGeometry} renderOrder={2} scale={1.015}>
        <meshBasicMaterial
          color="#4da6ff"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          depthTest={true}
        />
      </mesh>

      {/* Outer atmosphere — soft wide halo */}
      <mesh geometry={baseSphereGeometry} renderOrder={3} scale={1.04}>
        <meshBasicMaterial
          color="#3a8fd4"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          depthTest={true}
        />
      </mesh>
    </group>
  );
}
