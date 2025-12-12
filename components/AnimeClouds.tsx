'use client';

import { useEffect, useRef } from 'react';

export default function AnimeClouds() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctxNullable = canvas.getContext('2d');
        if (!ctxNullable) return;
        const ctx = ctxNullable; // Now TypeScript knows ctx is non-null

        let W: number, H: number;
        let t = 0;

        // Resize canvas
        function resize() {
            if (!canvas || !ctx) return;
            const dpr = window.devicePixelRatio || 1;
            W = canvas.width = canvas.offsetWidth * dpr;
            H = canvas.height = canvas.offsetHeight * dpr;
            ctx.scale(dpr, dpr);
        }
        resize();
        window.addEventListener('resize', resize);

        // ===== Perlin Noise Generator =====
        function noise(x: number, y: number): number {
            const X = Math.floor(x) & 255;
            const Y = Math.floor(y) & 255;
            x -= Math.floor(x);
            y -= Math.floor(y);
            const u = fade(x);
            const v = fade(y);

            const A = PERM[X] + Y;
            const B = PERM[X + 1] + Y;

            return lerp(v,
                lerp(u, grad(PERM[A], x, y), grad(PERM[B], x - 1, y)),
                lerp(u, grad(PERM[A + 1], x, y - 1), grad(PERM[B + 1], x - 1, y - 1))
            );
        }

        function lerp(t: number, a: number, b: number) { return a + t * (b - a); }
        function fade(t: number) { return t * t * t * (t * (t * 6 - 15) + 10); }
        function grad(hash: number, x: number, y: number) {
            switch (hash & 3) {
                case 0: return x + y;
                case 1: return -x + y;
                case 2: return x - y;
                default: return -x - y;
            }
        }

        // Random permutation table for noise
        const PERM = new Array(512);
        const p = [];
        for (let i = 0; i < 256; i++) { p[i] = Math.floor(Math.random() * 256); }
        for (let i = 0; i < 512; i++) { PERM[i] = p[i & 255]; }

        // ===== Cloud Rendering =====
        function drawCloudLayer(baseSpeed: number, scale: number, alpha: number, color: { r: number, g: number, b: number }) {
            ctx.globalAlpha = alpha;

            for (let y = 0; y < H; y += 6) {
                for (let x = 0; x < W; x += 6) {
                    let n = noise((x * scale) + t * baseSpeed, (y * scale) + t * baseSpeed);
                    if (n > 0.25) {
                        let a = (n - 0.25) * 2;
                        ctx.fillStyle = `rgba(${color.r},${color.g},${color.b},${a})`;
                        ctx.fillRect(x, y, 10, 10);
                    }
                }
            }
        }

        // ===== Animation Loop =====
        function animate() {
            ctx.clearRect(0, 0, W, H);

            // LAYER 1: big slow clouds
            drawCloudLayer(0.0008, 0.008, 0.9, { r: 255, g: 255, b: 255 });

            // LAYER 2: mid wispy clouds (faster)
            drawCloudLayer(0.0015, 0.012, 0.7, { r: 255, g: 255, b: 255 });

            // LAYER 3: thin streaks (anime vibe)
            drawCloudLayer(0.0025, 0.02, 0.5, { r: 245, g: 245, b: 255 });

            // little movement over time
            t += 1.2;
            requestAnimationFrame(animate);
        }
        animate();

        return () => {
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-[320px] z-[2] pointer-events-none hidden md:block"
            aria-hidden="true"
        />
    );
}
