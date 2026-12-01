import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Box3, Group, Vector3 } from 'three';

export const headphoneModels = [
  { name: 'PIONEER HDJ-X5', file: '/models/pioneer_hdj-x5_headphones.glb', number: '01' },
  { name: 'FORM / HEADPHONES', file: '/models/headphones.glb', number: '02' },
] as const;

function LoadedHeadphones({ src, autoSpin }: { src: string; autoSpin: boolean }) {
  const gltf = useGLTF(src);
  const pivot = useRef<Group>(null!);
  const model = useMemo(() => {
    const clone = gltf.scene.clone(true);
    const bounds = new Box3().setFromObject(clone);
    const center = bounds.getCenter(new Vector3());
    const size = bounds.getSize(new Vector3());
    clone.position.sub(center);
    clone.scale.multiplyScalar(2.25 / Math.max(size.x, size.y, size.z, 0.01));
    return clone;
  }, [gltf.scene]);
  useFrame((state, delta) => {
    if (!pivot.current || !autoSpin) return;
    pivot.current.rotation.y += delta * 0.34;
    pivot.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.48) * 0.11;
    pivot.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.12;
  });
  return <group ref={pivot}><primitive object={model} /></group>;
}

export function HeadphoneModel({ src, autoSpin = true }: { src: string; autoSpin?: boolean }) {
  return <LoadedHeadphones src={src} autoSpin={autoSpin} />;
}
