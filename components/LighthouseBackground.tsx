'use client';

import { useRef, useEffect } from 'react';
import * as THREE from 'three';

export function LighthouseBackground() {
    const mountRef = useRef<HTMLDivElement>(null);
    const mouseRef = useRef({ x: 0, y: 0 });

    useEffect(() => {
        if (!mountRef.current) return;

        // Scene setup
        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x0a1929, 0.002);

        // Camera - positioned to view lighthouse on the right
        const camera = new THREE.PerspectiveCamera(
            60,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.set(-12, 8, 8); // View from left side
        camera.lookAt(8, 5, 0); // Look at lighthouse on right

        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        mountRef.current.appendChild(renderer.domElement);

        // Lights
        const ambientLight = new THREE.AmbientLight(0x404060, 0.3);
        scene.add(ambientLight);

        const moonLight = new THREE.DirectionalLight(0x9db4ff, 0.5);
        moonLight.position.set(-10, 20, 10);
        scene.add(moonLight);

        // Create lighthouse group to position it on the right
        const lighthouseGroup = new THREE.Group();
        lighthouseGroup.position.set(8, 0, 0); // Position on right side
        scene.add(lighthouseGroup);

        // Lighthouse base (stone foundation)
        const baseGeometry = new THREE.CylinderGeometry(1.5, 2, 2, 16);
        const baseMaterial = new THREE.MeshStandardMaterial({
            color: 0x3a3a3a,
            roughness: 0.9,
            metalness: 0.1,
        });
        const base = new THREE.Mesh(baseGeometry, baseMaterial);
        base.position.y = 1;
        base.castShadow = true;
        lighthouseGroup.add(base);

        // Lighthouse tower (main body)
        const towerGeometry = new THREE.CylinderGeometry(1.2, 1.4, 12, 16);
        const towerMaterial = new THREE.MeshStandardMaterial({
            color: 0xf5f5f5,
            roughness: 0.7,
            metalness: 0.2,
        });
        const tower = new THREE.Mesh(towerGeometry, towerMaterial);
        tower.position.y = 8;
        tower.castShadow = true;
        lighthouseGroup.add(tower);

        // Red stripes
        const stripeCount = 4;
        for (let i = 0; i < stripeCount; i++) {
            const stripeGeometry = new THREE.CylinderGeometry(1.21, 1.41, 1.5, 16);
            const stripeMaterial = new THREE.MeshStandardMaterial({
                color: 0xcc0000,
                roughness: 0.6,
                metalness: 0.3,
            });
            const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
            stripe.position.y = 3 + i * 2.5;
            stripe.castShadow = true;
            lighthouseGroup.add(stripe);
        }

        // Light room (top section)
        const lightRoomGeometry = new THREE.CylinderGeometry(1.3, 1.3, 2, 8);
        const lightRoomMaterial = new THREE.MeshStandardMaterial({
            color: 0x2a2a2a,
            roughness: 0.4,
            metalness: 0.6,
        });
        const lightRoom = new THREE.Mesh(lightRoomGeometry, lightRoomMaterial);
        lightRoom.position.y = 15;
        lightRoom.castShadow = true;
        lighthouseGroup.add(lightRoom);

        // Glass windows for light room
        const windowGeometry = new THREE.BoxGeometry(0.3, 1.5, 1.2);
        const windowMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xffd700,
            transparent: true,
            opacity: 0.7,
            roughness: 0.1,
            metalness: 0.9,
            emissive: 0xffaa00,
            emissiveIntensity: 0.5,
        });

        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const window = new THREE.Mesh(windowGeometry, windowMaterial);
            window.position.set(
                Math.cos(angle) * 1.3,
                15,
                Math.sin(angle) * 1.3
            );
            window.rotation.y = -angle;
            lighthouseGroup.add(window);
        }

        // Roof (cone)
        const roofGeometry = new THREE.ConeGeometry(1.5, 2, 8);
        const roofMaterial = new THREE.MeshStandardMaterial({
            color: 0x8b0000,
            roughness: 0.5,
            metalness: 0.4,
        });
        const roof = new THREE.Mesh(roofGeometry, roofMaterial);
        roof.position.y = 17;
        roof.castShadow = true;
        lighthouseGroup.add(roof);

        // Spotlight (the main light beam)
        const spotlight = new THREE.SpotLight(0xffdd88, 3, 50, Math.PI / 6, 0.5, 1);
        spotlight.position.set(8, 15, 0);
        spotlight.castShadow = true;
        spotlight.shadow.mapSize.width = 1024;
        spotlight.shadow.mapSize.height = 1024;
        scene.add(spotlight);
        scene.add(spotlight.target);

        // Light beam visualization (cone)
        const beamGeometry = new THREE.ConeGeometry(0.5, 30, 32, 1, true);
        const beamMaterial = new THREE.MeshBasicMaterial({
            color: 0xffdd88,
            transparent: true,
            opacity: 0.15,
            side: THREE.DoubleSide,
        });
        const lightBeam = new THREE.Mesh(beamGeometry, beamMaterial);
        lightBeam.position.set(8, 15, 0);
        lightBeam.rotation.x = Math.PI;
        scene.add(lightBeam);

        // Point light at top for glow
        const topLight = new THREE.PointLight(0xffdd88, 2, 20);
        topLight.position.set(8, 15, 0);
        scene.add(topLight);

        // Ocean plane
        const oceanGeometry = new THREE.PlaneGeometry(100, 100, 50, 50);
        const oceanMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a4d7a,
            roughness: 0.3,
            metalness: 0.7,
        });
        const ocean = new THREE.Mesh(oceanGeometry, oceanMaterial);
        ocean.rotation.x = -Math.PI / 2;
        ocean.position.y = -0.5;
        ocean.receiveShadow = true;
        scene.add(ocean);

        // Animate ocean waves
        const oceanPositions = oceanGeometry.attributes.position;
        const originalPositions: number[] = [];
        for (let i = 0; i < oceanPositions.count; i++) {
            originalPositions.push(
                oceanPositions.getX(i),
                oceanPositions.getY(i),
                oceanPositions.getZ(i)
            );
        }

        // Stars
        const starsGeometry = new THREE.BufferGeometry();
        const starsMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.1,
            transparent: true,
        });

        const starsVertices = [];
        for (let i = 0; i < 1000; i++) {
            const x = (Math.random() - 0.5) * 200;
            const y = Math.random() * 100 + 20;
            const z = (Math.random() - 0.5) * 200;
            starsVertices.push(x, y, z);
        }

        starsGeometry.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(starsVertices, 3)
        );
        const stars = new THREE.Points(starsGeometry, starsMaterial);
        scene.add(stars);

        // Mouse movement handler
        const handleMouseMove = (event: MouseEvent) => {
            mouseRef.current = {
                x: (event.clientX / window.innerWidth) * 2 - 1,
                y: -(event.clientY / window.innerHeight) * 2 + 1,
            };
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Animation
        let time = 0;
        const animate = () => {
            time += 0.01;

            // Animate ocean waves
            for (let i = 0; i < oceanPositions.count; i++) {
                const x = originalPositions[i * 3];
                const z = originalPositions[i * 3 + 2];
                const wave = Math.sin(x * 0.5 + time) * 0.1 + Math.cos(z * 0.5 + time * 0.7) * 0.1;
                oceanPositions.setZ(i, wave);
            }
            oceanPositions.needsUpdate = true;

            // Rotate light beam based on mouse
            const targetX = mouseRef.current.x * 20;
            const targetZ = mouseRef.current.y * 20;

            spotlight.target.position.x = 8 + targetX;
            spotlight.target.position.z = targetZ;
            spotlight.target.updateMatrixWorld();

            lightBeam.rotation.z = -mouseRef.current.x * 0.5;
            lightBeam.rotation.x = Math.PI + mouseRef.current.y * 0.3;

            // Rotate lighthouse light slowly
            lightRoom.rotation.y += 0.005;

            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };

        animate();

        // Handle resize
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            if (mountRef.current) {
                mountRef.current.removeChild(renderer.domElement);
            }
            renderer.dispose();
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className='fixed inset-0 w-full h-full pointer-events-none'
            style={{ zIndex: 1 }}
        />
    );
}
