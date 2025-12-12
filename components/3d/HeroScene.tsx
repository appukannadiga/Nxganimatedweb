'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import ParticleField from './ParticleField';
import AnimatedImage from './AnimatedImage';

interface HeroSceneProps {
    imagePath?: string;
}

export default function HeroScene({ imagePath }: HeroSceneProps) {
    return (
        <div className="w-full h-screen fixed top-0 left-0 -z-10">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                    autoRotate
                    autoRotateSpeed={0.5}
                />

                {/* Lighting */}
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#00f0ff" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#b400ff" />

                {/* Particle Field */}
                <Suspense fallback={null}>
                    <ParticleField count={2000} />
                </Suspense>

                {/* Animated Image (if provided) */}
                {imagePath && (
                    <Suspense fallback={null}>
                        <AnimatedImage imagePath={imagePath} position={[0, 0, 0]} scale={2} />
                    </Suspense>
                )}
            </Canvas>
        </div>
    );
}
