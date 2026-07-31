import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { Mesh } from "three";

export function Earth() {
  const cloudRef = useRef<Mesh>(null);

  const [dayMap, cloudMap] = useTexture([
    "/textures/2k_earth_daymap.jpg",
    "/textures/2k_earth_clouds.jpg",
  ]);

  // ⚡ Bolt: Pre-allocate a single base geometry to optimize memory and instantiation time.
  // We reuse this across multiple <mesh> components via the geometry prop and apply the scale prop
  // instead of using standard helper components (<Sphere>) that instantiate distinct geometries per instance.
  const baseGeometry = useMemo(() => new THREE.SphereGeometry(1, 64, 64), []);

  useFrame((_, delta) => {
    if (cloudRef.current) {
      cloudRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <group>
      {/* Earth surface */}
      <mesh geometry={baseGeometry} renderOrder={0}>
        <meshStandardMaterial
          map={dayMap}
          metalness={0.1}
          roughness={0.7}
          emissive="#000510"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Cloud layer */}
      <mesh ref={cloudRef} geometry={baseGeometry} scale={1.005} renderOrder={1}>
        <meshStandardMaterial
          map={cloudMap}
          transparent
          opacity={0.3}
          depthWrite={false}
          depthTest={true}
        />
      </mesh>

      {/* Inner atmosphere — tight crisp rim */}
      <mesh geometry={baseGeometry} scale={1.015} renderOrder={2}>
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
      <mesh geometry={baseGeometry} scale={1.04} renderOrder={3}>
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
