'use client';

import { useEffect, useRef } from 'react';

export default function FallingPetalsBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctxNullable = canvas.getContext('2d');
        if (!ctxNullable) return;
        const ctx = ctxNullable; // Now TypeScript knows ctx is non-null

        let W: number, H: number;
        let particles: any[] = [];
        let rafId = 0;

        function resize() {
            if (!canvas) return;
            W = canvas.width = window.innerWidth;
            H = canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        // Create smaller falling petals
        function createParticles(count: number) {
            particles = [];
            const pinkColors = [
                'rgba(247, 203, 227, 0.7)',
                'rgba(243, 182, 214, 0.65)',
                'rgba(247, 168, 207, 0.7)',
                'rgba(255, 105, 180, 0.6)',
                'rgba(255, 20, 147, 0.55)',
                'rgba(255, 182, 193, 0.65)',
                'rgba(255, 192, 203, 0.6)'
            ];

            for (let i = 0; i < count; i++) {
                const size = 4 + Math.random() * 16;
                const color = pinkColors[Math.floor(Math.random() * pinkColors.length)];

                particles.push({
                    x: Math.random() * W,
                    y: Math.random() * H - H, // Start above screen
                    size: size,
                    angle: Math.random() * Math.PI * 2,
                    rot: (Math.random() * 0.03) - 0.015,
                    vx: (Math.random() - 0.5) * 0.6,
                    vy: 0.8 + Math.random() * 1.2,
                    swayPhase: Math.random() * Math.PI * 2,
                    swaySpeed: 0.01 + Math.random() * 0.015,
                    swayAmplitude: 10 + Math.random() * 20,
                    color
                });
            }
        }

        // Draw petal
        function drawParticle(p: any) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);

            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.moveTo(0, -p.size / 2);
            ctx.bezierCurveTo(p.size / 2, -p.size / 2, p.size / 2, p.size / 2, 0, p.size);
            ctx.bezierCurveTo(-p.size / 2, p.size / 2, -p.size / 2, -p.size / 2, 0, -p.size / 2);
            ctx.fill();

            ctx.restore();
        }

        // Animation loop
        function animate() {
            ctx.clearRect(0, 0, W, H);

            particles.forEach(p => {
                p.swayPhase += p.swaySpeed;
                const windSway = Math.sin(p.swayPhase) * p.swayAmplitude;

                p.x += p.vx + windSway * 0.02;
                p.y += p.vy + Math.cos(p.swayPhase * 0.5) * 0.3;
                p.angle += p.rot;

                // Wrap horizontally
                if (p.x < -50) p.x = W + 50;
                if (p.x > W + 50) p.x = -50;

                // Respawn at top when falling off bottom
                if (p.y > H + 50) {
                    p.y = -50;
                    p.x = Math.random() * W;
                }

                drawParticle(p);
            });

            rafId = requestAnimationFrame(animate);
        }

        // Initialize with 80-120 petals
        createParticles(80 + Math.floor(Math.random() * 40));
        animate();

        return () => {
            window.removeEventListener('resize', resize);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-10"
            aria-hidden="true"
        />
    );
}
