'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Youtube } from 'lucide-react';
import Link from 'next/link';
import { SOCIAL_LINKS } from '@/lib/constants';

export default function YouTubePage() {
    useEffect(() => {
        // Sakura petals animation
        const canvas = document.getElementById('sakura-canvas') as HTMLCanvasElement;
        if (!canvas) return;

        const ctxNullable = canvas.getContext('2d', { alpha: true });
        if (!ctxNullable) return;
        const ctx = ctxNullable; // Now TypeScript knows ctx is non-null

        const PETAL_COUNT = 60;
        const SIZE_RANGE = [12, 28];
        const SPEED_Y = [0.6, 2.2];
        const SPEED_X = [-0.6, 0.6];
        const ROT_SPEED = [-0.02, 0.02];
        const WIND_VARIATION = 0.002;

        let DPR = window.devicePixelRatio || 1;

        function resize() {
            const rect = canvas.getBoundingClientRect();
            canvas.width = Math.max(1, Math.floor(rect.width * DPR));
            canvas.height = Math.max(1, Math.floor(rect.height * DPR));
            canvas.style.width = rect.width + 'px';
            canvas.style.height = rect.height + 'px';
            if (ctx) ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        }

        function makePetal() {
            const w = canvas.width / DPR, h = canvas.height / DPR;
            const size = randRange(SIZE_RANGE[0], SIZE_RANGE[1]);
            return {
                x: Math.random() * w,
                y: randRange(-h * 1.2, -10),
                size: size,
                vy: randRange(SPEED_Y[0], SPEED_Y[1]),
                vx: randRange(SPEED_X[0], SPEED_X[1]),
                rot: Math.random() * Math.PI * 2,
                rotSpeed: randRange(ROT_SPEED[0], ROT_SPEED[1]),
                sway: Math.random() * Math.PI * 2,
                opacity: randRange(0.6, 1)
            };
        }

        function randRange(a: number, b: number) { return a + Math.random() * (b - a); }

        function drawPetal(p: any) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            const w = p.size, h = p.size * 0.6;
            const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
            g.addColorStop(0, 'rgba(255,210,230,' + (0.95 * p.opacity) + ')');
            g.addColorStop(0.6, 'rgba(255,170,195,' + (0.95 * p.opacity) + ')');
            g.addColorStop(1, 'rgba(255,140,170,' + (0.9 * p.opacity) + ')');

            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.globalAlpha = 0.25 * p.opacity;
            ctx.beginPath();
            ctx.ellipse(-w * 0.08, -h * 0.18, w * 0.18, h * 0.18, 0, 0, Math.PI * 2);
            ctx.fillStyle = 'white';
            ctx.fill();

            ctx.restore();
            ctx.globalAlpha = 1;
        }

        let petals: any[] = [];
        function initPetals() {
            petals = [];
            for (let i = 0; i < PETAL_COUNT; i++) petals.push(makePetal());
        }

        let last = performance.now();
        let wind = 0;

        function tick(now: number) {
            const dt = Math.min(40, now - last);
            last = now;
            update(dt / 16.67);
            render();
            requestAnimationFrame(tick);
        }

        function update(delta: number) {
            const w = canvas.width / DPR, h = canvas.height / DPR;
            wind += (Math.random() - 0.5) * WIND_VARIATION;
            for (let p of petals) {
                p.x += (p.vx + Math.sin(p.sway) * 0.3 + wind) * delta;
                p.y += p.vy * delta;
                p.rot += p.rotSpeed * delta;
                p.sway += 0.03 * delta;

                if (p.y - p.size > h || p.x < -p.size * 2 || p.x > w + p.size * 2) {
                    p.x = Math.random() * w;
                    p.y = randRange(-h * 0.8, -10);
                    p.vy = randRange(SPEED_Y[0], SPEED_Y[1]);
                    p.vx = randRange(SPEED_X[0], SPEED_X[1]);
                    p.rot = Math.random() * Math.PI * 2;
                    p.rotSpeed = randRange(ROT_SPEED[0], ROT_SPEED[1]);
                    p.size = randRange(SIZE_RANGE[0], SIZE_RANGE[1]);
                    p.opacity = randRange(0.6, 1);
                }
            }
        }

        function render() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let p of petals) drawPetal(p);
        }

        function start() {
            resize();
            DPR = window.devicePixelRatio || 1;
            initPetals();
            last = performance.now();
            requestAnimationFrame(tick);
        }

        const handleResize = () => {
            clearTimeout((window as any)._sakuraResize);
            (window as any)._sakuraResize = setTimeout(() => {
                resize();
                initPetals();
            }, 80);
        };

        window.addEventListener('resize', handleResize);
        start();

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div className="relative min-h-screen flex items-center justify-center">
            {/* Full Page Background Image */}
            <div
                className="fixed inset-0 w-full h-full -z-10"
                style={{
                    backgroundImage: 'url(/images/youtube-fullpage.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundAttachment: 'fixed'
                }}
            >
                {/* Sakura Petals Canvas */}
                <canvas id="sakura-canvas" className="absolute inset-0 w-full h-full pointer-events-none" />

                {/* Subtle overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
            </div>

            {/* Centered Content */}
            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-4xl mx-auto"
                >
                    {/* YouTube Icon */}
                    <div className="flex justify-center mb-8">
                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1]
                            }}
                            transition={{
                                rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                                scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                            }}
                            className="p-8 rounded-full bg-gradient-to-br from-pink-400/30 to-purple-400/30 backdrop-blur-md border-2 border-pink-300/50 shadow-2xl"
                        >
                            <Youtube size={80} className="text-white drop-shadow-lg" />
                        </motion.div>
                    </div>

                    {/* Title - Matching sakura theme */}
                    <motion.h1
                        className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold mb-8"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        style={{
                            background: 'linear-gradient(135deg, #FFB6D9 0%, #FFC9E5 25%, #FFD4EC 50%, #FFA8D5 75%, #FF9ACF 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            textShadow: '0 4px 20px rgba(255, 182, 217, 0.3)',
                            filter: 'drop-shadow(0 0 30px rgba(255, 192, 230, 0.4))'
                        }}
                    >
                        NextGenX
                    </motion.h1>

                    {/* Subtitle - Matching sakura theme */}
                    <motion.p
                        className="text-2xl sm:text-3xl md:text-4xl mb-12 font-light"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        style={{
                            color: '#FFF0F5',
                            textShadow: '0 2px 10px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 192, 230, 0.5)',
                            fontFamily: 'system-ui, -apple-system, sans-serif',
                            letterSpacing: '0.02em'
                        }}
                    >
                        YouTube Channel
                    </motion.p>

                    {/* Sakura-themed Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                    >
                        {/* Subscribe Button - Sakura Pink */}
                        <Link
                            href={SOCIAL_LINKS.youtube}
                            target="_blank"
                            className="group relative px-10 py-5 overflow-hidden rounded-full transition-all duration-300 hover:scale-105"
                            style={{
                                background: 'linear-gradient(135deg, #FFB6D9 0%, #FF9ACF 100%)',
                                boxShadow: '0 8px 25px rgba(255, 154, 207, 0.4), 0 0 40px rgba(255, 182, 217, 0.3)',
                                border: '2px solid rgba(255, 255, 255, 0.3)'
                            }}
                        >
                            <div className="relative z-10 flex items-center gap-3">
                                <Youtube size={28} className="text-white drop-shadow-md" />
                                <span className="text-xl font-semibold text-white drop-shadow-md">
                                    Subscribe Now
                                </span>
                            </div>
                            <div
                                className="absolute inset-0 bg-gradient-to-r from-pink-300/50 to-purple-300/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            />
                        </Link>

                        {/* Watch Videos Button - Sakura Purple */}
                        <Link
                            href={SOCIAL_LINKS.youtube}
                            target="_blank"
                            className="group relative px-10 py-5 overflow-hidden rounded-full transition-all duration-300 hover:scale-105"
                            style={{
                                background: 'linear-gradient(135deg, #E6B8FF 0%, #D8A5FF 100%)',
                                boxShadow: '0 8px 25px rgba(216, 165, 255, 0.4), 0 0 40px rgba(230, 184, 255, 0.3)',
                                border: '2px solid rgba(255, 255, 255, 0.3)'
                            }}
                        >
                            <div className="relative z-10 flex items-center gap-3">
                                <svg
                                    className="w-7 h-7 text-white drop-shadow-md"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                                <span className="text-xl font-semibold text-white drop-shadow-md">
                                    Watch Videos
                                </span>
                            </div>
                            <div
                                className="absolute inset-0 bg-gradient-to-r from-purple-300/50 to-pink-300/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            />
                        </Link>
                    </motion.div>

                    {/* Decorative Japanese-style text */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="mt-12 text-lg sm:text-xl"
                        style={{
                            color: '#FFE6F0',
                            textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                            fontFamily: 'Georgia, serif',
                            fontStyle: 'italic',
                            letterSpacing: '0.05em'
                        }}
                    >
                        Explore the beauty of innovation
                    </motion.p>
                </motion.div>
            </div>
        </div>
    );
}
