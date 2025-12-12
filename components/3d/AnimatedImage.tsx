'use client';

import { useRef, useState } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';
import * as THREE from 'three';

interface AnimatedImageProps {
    imagePath: string;
    position?: [number, number, number];
    scale?: number;
}

export default function AnimatedImage({
    imagePath,
    position = [0, 0, 0],
    scale = 1
}: AnimatedImageProps) {
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);

    // Load texture
    const texture = useLoader(TextureLoader, imagePath);

    useFrame((state) => {
        if (meshRef.current) {
            // Floating animation
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.1;

            // Rotation on hover
            if (hovered) {
                meshRef.current.rotation.y += 0.01;
            }

            // Subtle rotation
            meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
        }
    });

    return (
        <mesh
            ref={meshRef}
            position={position}
            scale={hovered ? scale * 1.1 : scale}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
        >
            <planeGeometry args={[2, 2]} />
            <meshStandardMaterial
                map={texture}
                transparent
                opacity={0.9}
                side={THREE.DoubleSide}
                emissive="#00f0ff"
                emissiveIntensity={hovered ? 0.3 : 0.1}
            />
        </mesh>
    );
}
