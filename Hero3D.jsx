import { Canvas } from "@react-three/fiber";
import { ScrollControls } from "@react-three/drei";
import Bands from "./Bands";

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 3, 10], fov: 40 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1
      }}
    >
      {/* Background color */}
      <color attach="background" args={["#0c2b34"]} />

      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={0.8} />

      {/* Scroll-driven depth */}
      <ScrollControls pages={2} damping={0.25}>
        <Bands />
      </ScrollControls>
    </Canvas>
  );
}
