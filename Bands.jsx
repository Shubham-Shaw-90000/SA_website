import { useFrame } from "@react-three/fiber";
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

export default function GrowingStrips() {
  const refs = useRef([]);

  const maxHeight = 8;
  const growSpeed = 4;
  const startY = 6;
  const stopY = -2;

  // ✅ CENTERING LOGIC (must be outside JSX)
  const spacing = 1.2;
  const centerOffset = (colors.length - 1) * spacing * 0.5;

  useFrame((state, delta) => {
  refs.current.forEach((mesh) => {
    if (!mesh) return;

    let h = mesh.scale.y;

    if (h < maxHeight) {
      h += delta * growSpeed;
      mesh.scale.y = Math.min(h, maxHeight);
    }

    // Position ALWAYS derived from height
    mesh.position.y = startY - mesh.scale.y * 0.25;
  });
  });


  return (
    <group>
      {colors.map((color, i) => (
        <mesh
          key={i}
          ref={(el) => (refs.current[i] = el)}
          position={[
            i * spacing - centerOffset,
            startY,
            0
          ]}
          scale={[1, 0.001, 1]}
        >
          <boxGeometry args={[0.8, 1, 0.3]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}
    </group>
  );
}
