'use client';

import { useEffect, useRef } from 'react';

interface Particle {
    x: number;
    y: number;
    r: number;
    vx: number;
    vy: number;
    glow: number;
}

export default function DustParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        // Only run on desktop
        if (typeof window === 'undefined' || window.innerWidth <= 900) {
            return;
        }

        // Check for reduced motion preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Resize canvas to full viewport
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        // Create magical firefly/pollen particles
        const particleCount = 70;
        const particles: Particle[] = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 2 + 0.5,
                vx: (Math.random() - 0.5) * 0.2,
                vy: (Math.random() - 0.5) * 0.2,
                glow: Math.random() * 0.5 + 0.5
            });
        }

        // Continuous animation loop
        let animationId: number;
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                // Update position
                p.x += p.vx;
                p.y += p.vy;

                // Wrap around edges for continuous effect
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                // Draw glowing particle
                ctx.beginPath();
                ctx.globalAlpha = p.glow * 0.8;
                ctx.fillStyle = 'white';
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            });

            animationId = requestAnimationFrame(animate);
        };

        animate();

        // Cleanup
        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            id="lifeEffect"
            className="fixed inset-0 pointer-events-none z-50 hidden md:block"
            aria-hidden="true"
        />
    );
}
