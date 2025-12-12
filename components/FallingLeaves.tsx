'use client';

import { useEffect, useRef } from 'react';

interface Leaf {
    x: number;
    y: number;
    size: number;
    img: HTMLImageElement;
    vx: number;
    vy: number;
    rot: number;
    drot: number;
    swayPhase: number;
    swayAmp: number;
    opacity: number;
}

export default function FallingLeaves() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctxNullable = canvas.getContext('2d');
        if (!ctxNullable) return;
        const ctx = ctxNullable; // Now TypeScript knows ctx is non-null

        // Disable on narrow screens for performance (mobile)
        const MOBILE_MAX_W = 900;
        let enabled = window.innerWidth > MOBILE_MAX_W &&
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!enabled) {
            canvas.style.display = 'none';
            return;
        }

        // Tweak these for density / speed
        const BASE_COUNT = 28;
        const SPEED = 0.3;
        const SIZE_MIN = 18;
        const SIZE_MAX = 44;

        // Inline SVG leaf images (data-URIs) - 3 variations
        const leafSVGs = [
            // green leaf
            `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='50' viewBox='0 0 80 50'>
                <path d='M2 25 C20 2, 60 2, 78 25 C60 30, 30 50, 2 25' fill='#7fb069' stroke='#5e8b52' stroke-width='1'/>
            </svg>`,
            // yellow leaf
            `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='50' viewBox='0 0 80 50'>
                <path d='M2 25 C20 2, 60 2, 78 25 C60 30, 30 50, 2 25' fill='#f4c25a' stroke='#c99b38' stroke-width='1'/>
            </svg>`,
            // orange leaf
            `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='50' viewBox='0 0 80 50'>
                <path d='M2 25 C20 2, 60 2, 78 25 C60 30, 30 50, 2 25' fill='#e07a3d' stroke='#b85a2a' stroke-width='1'/>
            </svg>`
        ].map(s => 'data:image/svg+xml;utf8,' + encodeURIComponent(s));

        // Preload leaf images
        const leafImgs = leafSVGs.map(src => {
            const img = new Image();
            img.src = src;
            return img;
        });

        let particles: Leaf[] = [];
        let rafId: number;
        let last = performance.now();

        function rand(min: number, max: number) {
            return min + Math.random() * (max - min);
        }

        function resize() {
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        }

        function initParticles() {
            if (!canvas) return;
            const count = Math.round(BASE_COUNT * Math.max(0.6, canvas.width / 1400));
            particles = [];
            for (let i = 0; i < count; i++) {
                const startY = rand(-canvas.height * 0.6, canvas.height);
                particles.push({
                    x: rand(0, canvas.width),
                    y: startY,
                    size: rand(SIZE_MIN, SIZE_MAX) * (0.6 + Math.random() * 0.8),
                    img: leafImgs[Math.floor(Math.random() * leafImgs.length)],
                    vx: rand(-0.2, 0.6) * SPEED,
                    vy: rand(0.3, 1.0) * SPEED,
                    rot: rand(0, Math.PI * 2),
                    drot: rand(-0.003, 0.003) * (Math.random() < 0.5 ? 1 : 1.5),
                    swayPhase: Math.random() * Math.PI * 2,
                    swayAmp: rand(8, 36),
                    opacity: rand(0.6, 1)
                });
            }
        }

        function animate(now: number) {
            const dt = Math.min(40, now - last);
            last = now;

            if (!canvas || !ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                // Sway horizontally using sine + base vx
                p.swayPhase += 0.002 * dt * (0.8 + Math.random() * 0.6);
                const sway = Math.sin(p.swayPhase) * p.swayAmp;
                p.x += p.vx + sway * 0.0009 * dt;
                p.y += p.vy * (1 + 0.002 * Math.sin(p.swayPhase * 0.8));

                // Gentle rotation
                p.rot += p.drot * dt;

                // Wrap around: when leaf goes below bottom, respawn above
                if (canvas && p.y - p.size > canvas.height) {
                    p.y = rand(-canvas.height * 0.6, -20);
                    p.x = rand(0, canvas.width);
                    p.vx = rand(-0.2, 0.6) * SPEED;
                    p.vy = rand(0.3, 1.0) * SPEED;
                    p.opacity = rand(0.6, 1);
                }

                // Horizontal wrap
                if (canvas) {
                    if (p.x < -p.size) p.x = canvas.width + p.size;
                    if (p.x > canvas.width + p.size) p.x = -p.size;
                }

                // Draw with rotation
                ctx.save();
                ctx.globalAlpha = p.opacity;
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.drawImage(p.img, -p.size / 2, -p.size / 2, p.size, p.size * 0.65);
                ctx.restore();
            });

            rafId = requestAnimationFrame(animate);
        }

        function start() {
            if (!enabled) return;
            if (!rafId) {
                last = performance.now();
                rafId = requestAnimationFrame(animate);
            }
        }

        function stop() {
            if (rafId) cancelAnimationFrame(rafId);
        }

        // Initialize
        let loaded = 0;
        leafImgs.forEach(img => {
            if (img.complete) {
                loaded++;
                if (loaded === leafImgs.length) {
                    resize();
                    start();
                }
            } else {
                img.onload = () => {
                    loaded++;
                    if (loaded === leafImgs.length) {
                        resize();
                        start();
                    }
                };
            }
        });

        // Handle resize
        const handleResize = () => {
            clearTimeout((window as any)._leavesResizeTimer);
            (window as any)._leavesResizeTimer = setTimeout(() => {
                resize();
            }, 140);
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            stop();
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            id="leavesCanvas"
            className="fixed inset-0 pointer-events-none z-45 hidden md:block"
            style={{ mixBlendMode: 'screen', opacity: 0.95 }}
            aria-hidden="true"
        />
    );
}
