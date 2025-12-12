'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Instagram, ExternalLink, Code, Rocket } from 'lucide-react';
import { TEAM_MEMBERS } from '@/lib/constants';

export default function TeamPage() {
    const [flippedCard, setFlippedCard] = useState<number | null>(null);
    const [showJumpscare, setShowJumpscare] = useState(false);

    useEffect(() => {
        // Jumpscare trigger - one time after 6-7 seconds
        const jumpscareDelay = 6000 + Math.random() * 1000; // 6-7 seconds
        const jumpscareTimer = setTimeout(() => {
            setShowJumpscare(true);
            // Hide jumpscare after 1 second
            setTimeout(() => setShowJumpscare(false), 1000);
        }, jumpscareDelay);

        // Floating ghosts animation
        const canvas = document.getElementById('ghost-canvas') as HTMLCanvasElement;
        if (!canvas) return;

        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        const GHOST_COUNT = 8;
        let DPR = window.devicePixelRatio || 1;

        function resize() {
            if (!ctx) return;
            const rect = canvas.getBoundingClientRect();
            canvas.width = Math.max(1, Math.floor(rect.width * DPR));
            canvas.height = Math.max(1, Math.floor(rect.height * DPR));
            canvas.style.width = rect.width + 'px';
            canvas.style.height = rect.height + 'px';
            ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        }

        function makeGhost() {
            const w = canvas.width / DPR;
            const h = canvas.height / DPR;
            return {
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: 30 + Math.random() * 30,
                opacity: 0.3 + Math.random() * 0.4,
                wobble: Math.random() * Math.PI * 2,
                wobbleSpeed: 0.02 + Math.random() * 0.03,
            };
        }

        let ghosts: any[] = [];
        for (let i = 0; i < GHOST_COUNT; i++) {
            ghosts.push(makeGhost());
        }

        function drawGhost(ghost: any) {
            if (!ctx) return;
            const { x, y, size, opacity, wobble } = ghost;

            ctx.save();
            ctx.globalAlpha = opacity;

            // Ghost body (rounded shape)
            ctx.fillStyle = '#f0f0f0';
            ctx.beginPath();
            ctx.arc(x, y, size * 0.6, 0, Math.PI * 2);
            ctx.fill();

            // Ghost tail (wavy bottom)
            ctx.beginPath();
            ctx.moveTo(x - size * 0.6, y);
            for (let i = 0; i <= 3; i++) {
                const waveX = x - size * 0.6 + (i * size * 0.4);
                const waveY = y + size * 0.3 + Math.sin(wobble + i) * size * 0.15;
                ctx.lineTo(waveX, waveY);
            }
            ctx.lineTo(x + size * 0.6, y);
            ctx.closePath();
            ctx.fill();

            // Eyes
            ctx.fillStyle = '#000000';
            ctx.beginPath();
            ctx.arc(x - size * 0.2, y - size * 0.1, size * 0.08, 0, Math.PI * 2);
            ctx.arc(x + size * 0.2, y - size * 0.1, size * 0.08, 0, Math.PI * 2);
            ctx.fill();

            // Mouth (spooky)
            ctx.beginPath();
            ctx.arc(x, y + size * 0.1, size * 0.15, 0, Math.PI);
            ctx.stroke();

            ctx.restore();
        }

        function animate() {
            if (!ctx) return;
            const w = canvas.width / DPR;
            const h = canvas.height / DPR;

            ctx.clearRect(0, 0, w, h);

            ghosts.forEach((ghost) => {
                ghost.x += ghost.vx;
                ghost.y += ghost.vy;
                ghost.wobble += ghost.wobbleSpeed;

                // Bounce off edges
                if (ghost.x < 0 || ghost.x > w) ghost.vx *= -1;
                if (ghost.y < 0 || ghost.y > h) ghost.vy *= -1;

                drawGhost(ghost);
            });

            requestAnimationFrame(animate);
        }

        resize();
        window.addEventListener('resize', resize);
        animate();

        return () => {
            clearTimeout(jumpscareTimer);
            window.removeEventListener('resize', resize);
        };
    }, []);

    const teamData = [
        {
            ...TEAM_MEMBERS[0],
            bio: 'Co-Founder and Developer at NextGenX. Passionate about building innovative solutions and exploring the future of technology. Dedicated to creating impactful digital experiences.',
            skills: ['Full-Stack Development', 'Mobile Apps', 'UI/UX Design'],
            color: 'from-blue-500 to-cyan-500',
            icon: Code,
            avatar: '/images/team/manvanth.png',
        },
        {
            ...TEAM_MEMBERS[1],
            bio: 'Co-Founder and Developer at NextGenX. Expert in creating cutting-edge applications and driving technological innovation. Committed to excellence in every project.',
            skills: ['Software Engineering', 'Cloud Solutions', 'Innovation'],
            color: 'from-purple-500 to-pink-500',
            icon: Rocket,
            avatar: '/images/team/mithun.jpg',
        },
    ];

    return (
        <div className='relative min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black overflow-hidden'>
            {/* Jumpscare Effect */}
            {showJumpscare && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.5, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className='fixed inset-0 z-[9999] flex items-center justify-center bg-black'
                >
                    <div className='text-9xl animate-pulse'>👻</div>
                    <div className='absolute inset-0 bg-red-600 opacity-20 animate-pulse' />
                </motion.div>
            )}

            {/* Floating Ghosts Background */}
            <canvas
                id='ghost-canvas'
                className='fixed inset-0 w-full h-full pointer-events-none'
                style={{ zIndex: 1 }}
            />

            {/* Content */}
            <div className='relative z-10 min-h-screen py-20 px-4 sm:px-6 lg:px-8'>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className='text-center mb-16'
                >
                    <div className='flex items-center justify-center gap-4 mb-6'>
                        <Users size={64} className='text-blue-400' />
                    </div>
                    <h1 className='text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent'>
                        Meet Our Team
                    </h1>
                    <p className='text-xl text-white/80 max-w-2xl mx-auto mb-8'>
                        The passionate individuals behind NextGenX, dedicated to exploring the future of technology
                    </p>
                    <div className='flex items-center justify-center gap-8 text-white/70'>
                        <div className='flex flex-col items-center'>
                            <span className='text-4xl font-bold text-blue-400'>{TEAM_MEMBERS.length}</span>
                            <span className='text-sm'>Co-Founders</span>
                        </div>
                        <div className='flex flex-col items-center'>
                            <span className='text-4xl font-bold text-cyan-400'>100%</span>
                            <span className='text-sm'>Dedication</span>
                        </div>
                        <div className='flex flex-col items-center'>
                            <span className='text-4xl font-bold text-teal-400'>∞</span>
                            <span className='text-sm'>Innovation</span>
                        </div>
                    </div>
                </motion.div>

                {/* Team Grid */}
                <div className='max-w-5xl mx-auto'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-16'>
                        {teamData.map((member, index) => {
                            const Icon = member.icon;
                            const isFlipped = flippedCard === member.id;

                            return (
                                <motion.div
                                    key={member.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.2 }}
                                    className='relative h-[550px]'
                                    style={{ perspective: '1000px' }}
                                    onMouseEnter={() => setFlippedCard(member.id)}
                                    onMouseLeave={() => setFlippedCard(null)}
                                >
                                    <motion.div
                                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                                        transition={{ duration: 0.6 }}
                                        className='relative w-full h-full'
                                        style={{ transformStyle: 'preserve-3d' }}
                                    >
                                        {/* Front of Card */}
                                        <div
                                            className='absolute inset-0 rounded-3xl overflow-hidden backdrop-blur-xl bg-white/10 border-2 border-white/20 shadow-2xl'
                                            style={{ backfaceVisibility: 'hidden' }}
                                        >
                                            {/* Avatar */}
                                            <div className='relative h-72 overflow-hidden'>
                                                <img
                                                    src={member.avatar}
                                                    alt={member.name}
                                                    className='w-full h-full object-cover'
                                                />
                                                <div className={`absolute inset-0 bg-gradient-to-t ${member.color} opacity-40`} />
                                            </div>

                                            {/* Info */}
                                            <div className='p-6'>
                                                <div className='flex items-start justify-between mb-4'>
                                                    <div>
                                                        <h3 className='text-2xl font-bold text-white mb-1'>{member.name}</h3>
                                                        <p className='text-blue-300 font-semibold'>{member.role}</p>
                                                    </div>
                                                    <div className={`p-3 rounded-full bg-gradient-to-br ${member.color}`}>
                                                        <Icon size={24} className='text-white' />
                                                    </div>
                                                </div>

                                                {/* Skills */}
                                                <div className='flex flex-wrap gap-2 mb-6'>
                                                    {member.skills.map((skill) => (
                                                        <span
                                                            key={skill}
                                                            className='px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white/80 border border-white/20'
                                                        >
                                                            {skill}
                                                        </span>
                                                    ))}
                                                </div>

                                                <p className='text-white/60 text-sm text-center italic'>
                                                    Hover to see more
                                                </p>
                                            </div>
                                        </div>

                                        {/* Back of Card */}
                                        <div
                                            className={`absolute inset-0 rounded-3xl overflow-hidden backdrop-blur-xl bg-gradient-to-br ${member.color} border-2 border-white/20 shadow-2xl p-8 flex flex-col justify-between`}
                                            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                                        >
                                            <div>
                                                <h3 className='text-3xl font-bold text-white mb-2'>{member.name}</h3>
                                                <p className='text-white/90 font-semibold mb-6'>{member.role}</p>
                                                <p className='text-white/80 leading-relaxed mb-6'>{member.bio}</p>
                                            </div>

                                            {/* Social Links */}
                                            <div>
                                                <p className='text-white/70 text-sm mb-3 font-semibold'>Connect with me:</p>
                                                <div className='flex gap-3'>
                                                    <a
                                                        href={member.instagram}
                                                        target='_blank'
                                                        rel='noopener noreferrer'
                                                        className='flex-1 flex items-center justify-center gap-2 p-4 bg-white/20 backdrop-blur-sm rounded-2xl hover:bg-white/30 transition-all duration-300 hover:scale-105 border border-white/30'
                                                    >
                                                        <Instagram size={24} className='text-white' />
                                                        <span className='text-white font-semibold'>Instagram</span>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* About NextGenX */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className='max-w-4xl mx-auto mb-16'
                >
                    <div className='backdrop-blur-xl bg-white/5 rounded-3xl p-10 md:p-14 border-2 border-blue-400/20 shadow-2xl'>
                        <h2 className='text-4xl md:text-5xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>
                            About NextGenX
                        </h2>
                        <p className='text-lg md:text-xl text-white/80 mb-6 leading-relaxed text-center'>
                            Welcome to NextGenXplorer! We are dedicated to exploring the future of technology and sharing our discoveries with the world. Our mission is to create innovative solutions that make a difference.
                        </p>
                        <p className='text-lg text-white/70 leading-relaxed text-center'>
                            Founded by two passionate developers, NextGenX combines creativity, technical expertise, and a vision for the future to deliver exceptional digital experiences.
                        </p>
                    </div>
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className='text-center'
                >
                    <div className='backdrop-blur-xl bg-white/5 rounded-3xl p-10 md:p-14 border-2 border-blue-400/20 shadow-2xl max-w-4xl mx-auto'>
                        <h2 className='text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>
                            Connect With Us
                        </h2>
                        <p className='text-lg md:text-xl text-white/80 mb-8'>
                            Follow our journey on social media and stay updated with our latest projects and innovations
                        </p>
                        <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                            <a
                                href='https://www.instagram.com/nexgenxplorerr/'
                                target='_blank'
                                rel='noopener noreferrer'
                                className='inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-110 shadow-2xl hover:shadow-pink-500/50'
                            >
                                <Instagram size={28} />
                                Follow on Instagram
                                <ExternalLink size={20} />
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
