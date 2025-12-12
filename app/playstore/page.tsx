'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Download, Star, Play, ExternalLink, Sparkles } from 'lucide-react';

export default function PlayStorePage() {
    useEffect(() => {
        // Mandala pattern animation
        const canvas = document.getElementById('mandala-canvas') as HTMLCanvasElement;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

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

        function drawMandala(x: number, y: number, radius: number, petals: number, rotation: number) {
            if (!ctx) return;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rotation);

            // Draw ornate mandala pattern
            for (let i = 0; i < petals; i++) {
                const angle = (i / petals) * Math.PI * 2;

                ctx.save();
                ctx.rotate(angle);

                // Petal shape
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.quadraticCurveTo(radius * 0.3, -radius * 0.2, radius, 0);
                ctx.quadraticCurveTo(radius * 0.3, radius * 0.2, 0, 0);

                const gradient = ctx.createRadialGradient(0, 0, 0, radius / 2, 0, radius);
                gradient.addColorStop(0, 'rgba(255, 215, 0, 0.3)');
                gradient.addColorStop(0.5, 'rgba(218, 165, 32, 0.2)');
                gradient.addColorStop(1, 'rgba(184, 134, 11, 0.1)');

                ctx.fillStyle = gradient;
                ctx.fill();

                ctx.strokeStyle = 'rgba(255, 215, 0, 0.4)';
                ctx.lineWidth = 1;
                ctx.stroke();

                ctx.restore();
            }

            // Center circle
            ctx.beginPath();
            ctx.arc(0, 0, radius * 0.15, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 215, 0, 0.5)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(218, 165, 32, 0.8)';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.restore();
        }

        let time = 0;
        function animate() {
            if (!ctx) return;
            const w = canvas.width / DPR;
            const h = canvas.height / DPR;

            ctx.clearRect(0, 0, w, h);

            // Draw multiple mandalas
            const positions = [
                { x: w * 0.15, y: h * 0.2, radius: 80, petals: 12 },
                { x: w * 0.85, y: h * 0.3, radius: 100, petals: 16 },
                { x: w * 0.1, y: h * 0.7, radius: 60, petals: 8 },
                { x: w * 0.9, y: h * 0.8, radius: 70, petals: 10 },
                { x: w * 0.5, y: h * 0.5, radius: 120, petals: 20 },
            ];

            positions.forEach((pos, index) => {
                drawMandala(pos.x, pos.y, pos.radius, pos.petals, time * 0.0002 * (index % 2 === 0 ? 1 : -1));
            });

            time += 16;
            requestAnimationFrame(animate);
        }

        resize();
        window.addEventListener('resize', resize);
        animate();

        return () => {
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <div className='relative min-h-screen bg-gradient-to-br from-amber-900 via-orange-800 to-red-900 overflow-hidden'>
            {/* Mandala Pattern Background */}
            <canvas
                id='mandala-canvas'
                className='fixed inset-0 w-full h-full pointer-events-none'
                style={{ zIndex: 1 }}
            />

            {/* Ornate Border Pattern */}
            <div className='fixed inset-0 pointer-events-none' style={{ zIndex: 2 }}>
                <div className='absolute top-0 left-0 right-0 h-4 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-60' />
                <div className='absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-60' />
                <div className='absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-b from-transparent via-yellow-500 to-transparent opacity-60' />
                <div className='absolute top-0 bottom-0 right-0 w-4 bg-gradient-to-b from-transparent via-yellow-500 to-transparent opacity-60' />
            </div>

            {/* Content */}
            <div className='relative z-10 min-h-screen py-20 px-4 sm:px-6 lg:px-8'>
                {/* Palace-inspired Header */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className='text-center mb-16'
                >
                    {/* Decorative Top */}
                    <div className='flex justify-center mb-6'>
                        <div className='relative'>
                            <Sparkles size={80} className='text-yellow-400' />
                            <div className='absolute inset-0 flex items-center justify-center'>
                                <Smartphone size={40} className='text-amber-200' />
                            </div>
                        </div>
                    </div>

                    <h1 className='text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 bg-clip-text text-transparent drop-shadow-2xl' style={{ fontFamily: 'serif' }}>
                        NextGenX Apps
                    </h1>

                    <div className='flex items-center justify-center gap-3 mb-8'>
                        <div className='h-px w-20 bg-gradient-to-r from-transparent to-yellow-500' />
                        <Sparkles className='text-yellow-400' size={24} />
                        <div className='h-px w-20 bg-gradient-to-l from-transparent to-yellow-500' />
                    </div>

                    <p className='text-xl text-amber-100 max-w-2xl mx-auto mb-8 italic' style={{ fontFamily: 'serif' }}>
                        Discover our royal collection of innovative mobile applications
                    </p>

                    <div className='flex items-center justify-center gap-8 text-amber-200'>
                        <div className='flex flex-col items-center'>
                            <Download size={28} className='text-yellow-400 mb-2' />
                            <span className='text-2xl font-bold'>2M+</span>
                            <span className='text-sm'>Downloads</span>
                        </div>
                        <div className='flex flex-col items-center'>
                            <Star size={28} className='text-yellow-400 mb-2 fill-yellow-400' />
                            <span className='text-2xl font-bold'>4.7</span>
                            <span className='text-sm'>Rating</span>
                        </div>
                    </div>
                </motion.div>

                {/* Featured App - Reshme Info (Palace Card Style) */}
                <div className='max-w-5xl mx-auto mb-16'>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className='relative overflow-hidden rounded-3xl'
                        style={{
                            background: 'linear-gradient(135deg, rgba(255,215,0,0.2) 0%, rgba(218,165,32,0.3) 100%)',
                            backdropFilter: 'blur(20px)',
                            border: '3px solid rgba(255,215,0,0.4)',
                            boxShadow: '0 20px 60px rgba(255,215,0,0.3), inset 0 0 40px rgba(255,215,0,0.1)',
                        }}
                    >
                        {/* Ornate Header */}
                        <div className='relative p-8 md:p-12' style={{
                            background: 'linear-gradient(135deg, rgba(184,134,11,0.6) 0%, rgba(218,165,32,0.4) 100%)',
                        }}>
                            {/* Corner Decorations */}
                            <div className='absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-yellow-400 rounded-tl-lg' />
                            <div className='absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-yellow-400 rounded-tr-lg' />
                            <div className='absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-yellow-400 rounded-bl-lg' />
                            <div className='absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-yellow-400 rounded-br-lg' />

                            <div className='flex flex-col md:flex-row items-center gap-8'>
                                {/* App Icon */}
                                <div className='relative'>
                                    <div className='w-32 h-32 rounded-3xl bg-gradient-to-br from-yellow-400 to-orange-600 flex items-center justify-center shadow-2xl border-4 border-yellow-300'>
                                        <Smartphone size={64} className='text-white' />
                                    </div>
                                    <div className='absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-white'>
                                        <Star size={16} className='text-white fill-white' />
                                    </div>
                                </div>

                                {/* App Info */}
                                <div className='flex-1 text-center md:text-left'>
                                    <h2 className='text-4xl md:text-5xl font-bold text-yellow-200 mb-3' style={{ fontFamily: 'serif' }}>
                                        Reshme Info
                                    </h2>
                                    <p className='text-amber-100 text-lg mb-4 italic'>
                                        By NextGenX - Exploring the Future of Technology
                                    </p>
                                    <div className='flex flex-wrap gap-3 justify-center md:justify-start'>
                                        <span className='px-4 py-2 bg-yellow-500/30 backdrop-blur-sm rounded-full text-yellow-100 font-semibold border-2 border-yellow-400/50'>
                                            Information
                                        </span>
                                        <span className='px-4 py-2 bg-orange-500/30 backdrop-blur-sm rounded-full text-orange-100 font-semibold border-2 border-orange-400/50'>
                                            Utility
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* App Details */}
                        <div className='p-8 md:p-12'>
                            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
                                <div className='text-center p-6 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl border-2 border-yellow-400/30 backdrop-blur-sm'>
                                    <Download size={32} className='mx-auto mb-3 text-yellow-400' />
                                    <p className='text-2xl font-bold text-yellow-200 mb-1'>Available</p>
                                    <p className='text-amber-200/80'>On Play Store</p>
                                </div>
                                <div className='text-center p-6 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl border-2 border-yellow-400/30 backdrop-blur-sm'>
                                    <Star size={32} className='mx-auto mb-3 text-yellow-400 fill-yellow-400' />
                                    <p className='text-2xl font-bold text-yellow-200 mb-1'>NextGenX</p>
                                    <p className='text-amber-200/80'>Developer</p>
                                </div>
                                <div className='text-center p-6 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl border-2 border-yellow-400/30 backdrop-blur-sm'>
                                    <Sparkles size={32} className='mx-auto mb-3 text-yellow-400' />
                                    <p className='text-2xl font-bold text-yellow-200 mb-1'>Premium</p>
                                    <p className='text-amber-200/80'>Quality</p>
                                </div>
                            </div>

                            <div className='mb-8'>
                                <h3 className='text-2xl font-bold text-yellow-200 mb-4 text-center' style={{ fontFamily: 'serif' }}>
                                    About This Royal App
                                </h3>
                                <p className='text-amber-100 text-lg leading-relaxed text-center max-w-3xl mx-auto'>
                                    Reshme Info embodies our commitment to exploring the future of technology while honoring our rich cultural heritage. Download now to experience innovation crafted with excellence.
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <div className='flex flex-col sm:flex-row gap-4'>
                                <a
                                    href='https://play.google.com/store/apps/details?id=com.master.reshmeinfo'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='flex-1 flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-yellow-500/50 text-white border-2 border-yellow-300'
                                >
                                    <Play size={28} />
                                    Get on Play Store
                                </a>
                                <a
                                    href='https://reshmeinfo.web.app'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='flex-1 flex items-center justify-center gap-3 px-8 py-5 bg-amber-900/40 hover:bg-amber-900/60 backdrop-blur-sm border-2 border-yellow-400/50 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 shadow-xl text-yellow-200'
                                >
                                    <ExternalLink size={24} />
                                    Visit Website
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* CTA Section - Palace Style */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className='text-center'
                >
                    <div className='relative max-w-4xl mx-auto p-10 md:p-14 rounded-3xl overflow-hidden'
                        style={{
                            background: 'linear-gradient(135deg, rgba(255,215,0,0.2) 0%, rgba(218,165,32,0.3) 100%)',
                            backdropFilter: 'blur(20px)',
                            border: '3px solid rgba(255,215,0,0.4)',
                            boxShadow: '0 20px 60px rgba(255,215,0,0.3)',
                        }}
                    >
                        {/* Decorative Elements */}
                        <div className='absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>
                            <Sparkles size={48} className='text-yellow-400' />
                        </div>

                        <h2 className='text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent' style={{ fontFamily: 'serif' }}>
                            Experience Royal Innovation
                        </h2>
                        <p className='text-lg md:text-xl text-amber-100 mb-8 leading-relaxed'>
                            Download our apps from Google Play Store and embark on a journey of technological excellence inspired by India's rich heritage
                        </p>
                        <a
                            href='https://play.google.com/store/apps/dev?id=8262374975871504599'
                            target='_blank'
                            rel='noopener noreferrer'
                            className='inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 rounded-full font-bold text-xl transition-all duration-300 hover:scale-110 shadow-2xl hover:shadow-yellow-500/50 text-white border-2 border-yellow-300'
                        >
                            <Smartphone size={32} />
                            Explore on Play Store
                            <ExternalLink size={24} />
                        </a>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
