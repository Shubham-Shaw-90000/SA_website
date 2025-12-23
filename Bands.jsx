import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import { useRef } from "react";

const colors = [
  "#1c5a6e",
  "#9ad6d3",
  "#e7d0b6",
  "#a25a4f",
  "#642826",
  "#1c5a6e",
  "#9ad6d3"
];

export default function Bands() {
  const refs = useRef([]);
  const scroll = useScroll();

  useFrame((state, delta) => {
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;

      /* Downward ambient flow */
      mesh.position.y -= delta * (0.5 + i * 0.04);

      /* Loop back to top */
      if (mesh.position.y < -7) {
        mesh.position.y = 7;
      }

      /* Parallax depth */
      mesh.position.z = -i * 0.6 + scroll.offset * 3;
    });

    /* Camera push creates "coming toward screen" effect */
    state.camera.position.z = 10 - scroll.offset * 4;
  });

  return (
    <group rotation={[-Math.PI / 3, 0, 0]}>
      {colors.map((color, i) => (
        <mesh
          key={i}
          ref={(el) => (refs.current[i] = el)}
          position={[i * 1.2 - 4, 6, -i * 0.6]}
        >
          {/* Real 3D geometry */}
          <boxGeometry args={[0.8, 14, 0.3]} />
          <meshStandardMaterial
            color={color}
            roughness={0.75}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}
