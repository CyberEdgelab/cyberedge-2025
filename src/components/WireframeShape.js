import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

const WireframeShape = () => {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: '4px',         // 👈 place at bottom
        right: '8px',          // 👈 place at right
        width: '1000px',    // 👈 smaller size
        height: '1000px',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <Canvas camera={{ position: [0, 0, 4] }}>
        <mesh>
          <icosahedronGeometry args={[1.5, 0]} />
          <meshBasicMaterial wireframe color="#00fff7" transparent opacity={0.6} />
        </mesh>
        <OrbitControls enableZoom={false} autoRotate />
      </Canvas>
    </div>
  );
};

export default WireframeShape;
