import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Sky, BakeShadows, FlyControls } from "@react-three/drei";
import { Perf } from "r3f-perf";
import Manhattan from "./Manhattan-compressed.jsx";

const World = () => {
  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden" }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 20, 50], fov: 60, near: 0.1, far: 5000 }}
      >
        {/* Atmospherics */}
        <fog attach="fog" args={["#a0c4ff", 500, 2500]} />
        <Sky sunPosition={[100, 20, 100]} />

        {/* Lighting & Environment */}
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[100, 200, 50]}
          intensity={1.5}
          castShadow
        />
        <BakeShadows />

        {/* The Model */}
        <Suspense fallback={null}>
          <group scale={50} position={[0, -10, 0]}>
            <Manhattan />
          </group>
        </Suspense>

        {/* Antigravity Controls */}
        <FlyControls movementSpeed={100} rollSpeed={0.4} dragToLook={true} />

        {/* Metrics */}
        <Perf position="top-left" />
      </Canvas>
    </div>
  );
};

export default World;
