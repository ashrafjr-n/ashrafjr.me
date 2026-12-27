import { Text, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { pillShape } from "./pill";

/** drei's Text ref is troika's mesh, typed without its own props. */
type TroikaText = THREE.Mesh & { fillOpacity: number; outlineOpacity: number };

const BUTTON_WIDTH = 1.26;
const BUTTON_HEIGHT = 0.3;
const HALO = 0.8;

/**
 * Phones only (no hover there to reveal the title): the tile's name, large and
 * white, over a white button, so it reads as something to tap. Each sits in its
 * triangle's square corner, inside the frame down to a 9:20 screen. Taps go
 * through to the tile, which opens the portal.
 */
const TileLabel = ({ title, corner }: { title: string; corner: 'bottom-left' | 'top-right' }) => {
  const titleRef = useRef<TroikaText>(null);
  const buttonRef = useRef<THREE.Group>(null);
  const buttonTextRef = useRef<TroikaText>(null);
  const backRef = useRef<THREE.MeshBasicMaterial>(null);
  const shape = useMemo(() => pillShape(BUTTON_WIDTH, BUTTON_HEIGHT), []);
  const data = useScroll();
  const isLeft = corner === 'bottom-left';
  const x = isLeft ? -0.25 : 0.36;

  useFrame(() => {
    if (!titleRef.current || !buttonTextRef.current || !backRef.current) return;
    const d = data.range(0.92, 0.06);
    titleRef.current.fillOpacity = d;
    titleRef.current.outlineOpacity = d * HALO;
    buttonTextRef.current.fillOpacity = d;
    backRef.current.opacity = d;
  });

  // The button breathes, like the IN PROGRESS dot.
  useEffect(() => {
    if (!buttonRef.current) return;
    const pulse = gsap.to(buttonRef.current.scale, { x: 1.06, y: 1.06, duration: 0.9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    return () => { pulse.kill(); };
  }, []);

  return (
    <group position={[x, 0, 0.05]}>
      <Text
        ref={titleRef}
        font="./soria-font.ttf"
        color="white"
        fontSize={0.32}
        lineHeight={1.05}
        letterSpacing={0.08}
        position={[0, isLeft ? -1.42 : 1.8, 0]}
        anchorX={isLeft ? 'left' : 'right'}
        anchorY={isLeft ? 'bottom' : 'top'}
        textAlign={isLeft ? 'left' : 'right'}
        fillOpacity={0}
        // A soft dark halo: the paintings behind are bright in places.
        outlineColor="black"
        outlineBlur={0.1}
        outlineOpacity={0}
        raycast={() => null}>
        {title.replace(' ', '\n')}
      </Text>
      <group ref={buttonRef} position={[(isLeft ? 1 : -1) * BUTTON_WIDTH / 2, isLeft ? -1.66 : 0.86, 0]}>
        <mesh raycast={() => null}>
          <shapeGeometry args={[shape]} />
          <meshBasicMaterial ref={backRef} color="white" transparent opacity={0} toneMapped={false} />
        </mesh>
        <Text
          ref={buttonTextRef}
          font="./Vercetti-Regular.woff"
          color="black"
          fontSize={0.11}
          letterSpacing={0.1}
          position={[0, 0, 0.01]}
          anchorX="center"
          anchorY="middle"
          fillOpacity={0}
          raycast={() => null}>
          TAP TO OPEN
        </Text>
      </group>
    </group>
  );
};

export default TileLabel;
