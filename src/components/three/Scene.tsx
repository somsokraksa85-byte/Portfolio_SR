"use client";

import { Component, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { GridHelper } from "three";

/* If WebGL can't start, render nothing instead of crashing the page. */
class GLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const CELL = 2; // grid cell size; scroll wraps on this for a seamless loop

function MovingGrid({ y, opacity }: { y: number; opacity: number }) {
  const ref = useRef<GridHelper>(null);
  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    g.position.z = (g.position.z + delta * 2.6) % CELL;
    const m = g.material as { transparent: boolean; opacity: number };
    m.transparent = true;
    m.opacity = opacity;
  });
  return (
    <gridHelper ref={ref} args={[160, 80, "#0f766e", "#14b8a6"]} position={[0, y, 0]} />
  );
}

export default function Scene({ fog = "#f4f5f7" }: { fog?: string }) {
  return (
    <GLBoundary>
      <Canvas camera={{ position: [0, 5, 7], fov: 55 }} dpr={[1, 2]} gl={{ alpha: true }}>
        <fog attach="fog" args={[fog, 12, 44]} />
        <MovingGrid y={-2.5} opacity={0.95} />
        <MovingGrid y={7} opacity={0.7} />
      </Canvas>
    </GLBoundary>
  );
}
