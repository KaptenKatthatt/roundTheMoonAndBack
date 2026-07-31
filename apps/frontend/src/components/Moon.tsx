import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { MOON_RADIUS_KM, EARTH_RADIUS_KM } from "@rtmab/shared";
import { useMoonPosition } from "../hooks/useMoonPosition";
import { useTimeline } from "../hooks/useTimeline";
import * as THREE from "three";
import type { Group } from "three";

const MOON_RADIUS = MOON_RADIUS_KM / EARTH_RADIUS_KM;
const MOON_VISUAL_SCALE = 4; // Cinematic: 4× real proportional size
const MOON_VIS_R = MOON_RADIUS * MOON_VISUAL_SCALE;

const _moonPos = new THREE.Vector3();

// ⚡ Bolt: Pre-allocate geometries and reuse them across multiple meshes
// to optimize memory and instantiation time, applying individual scales.
const baseGeometry = new THREE.SphereGeometry(1, 64, 64);
const haloGeometry = new THREE.SphereGeometry(1, 48, 48);

export function Moon() {
  const groupRef = useRef<Group>(null);
  const moonMap = useTexture("/textures/2k_moon.jpg");
  const { getPositionAt } = useMoonPosition();

  useFrame(() => {
    if (!groupRef.current) return;
    // ⚡ Bolt: Read state in useFrame to avoid 60fps re-renders
    const { currentTime } = useTimeline.getState();
    getPositionAt(currentTime, _moonPos);
    groupRef.current.position.copy(_moonPos);
  });

  return (
    <group ref={groupRef}>
      {/* Always full-lit — meshBasicMaterial ignores scene lighting */}
      <mesh geometry={baseGeometry} scale={MOON_VIS_R}>
        <meshBasicMaterial map={moonMap} />
      </mesh>
      {/* Inner glow halo */}
      <mesh geometry={haloGeometry} scale={MOON_VIS_R * 1.08}>
        <meshBasicMaterial
          color="#b8c8ee"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* Outer glow halo */}
      <mesh geometry={haloGeometry} scale={MOON_VIS_R * 1.25}>
        <meshBasicMaterial
          color="#8899bb"
          transparent
          opacity={0.03}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* Illuminate nearby spacecraft during flyby */}
      <pointLight intensity={0.5} distance={12} color="#ddddef" />
    </group>
  );
}
