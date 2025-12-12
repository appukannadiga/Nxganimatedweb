'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Youtube, Instagram, Smartphone, Wrench } from 'lucide-react';
import Link from 'next/link';
import { SOCIAL_LINKS } from '@/lib/constants';
import { GenerativeMountainScene } from '@/components/3d/GenerativeMountainScene';

export default function HomePage() {
    return (
        <div className='relative min-h-screen bg-black overflow-hidden'>
            {/* Generative Mountain Scene Background */}
            <div className='fixed inset-0' style={{ zIndex: 0 }}>
                <GenerativeMountainScene />
            </div>

            {/* Content Overlay */}
            <div className='relative' style={{ zIndex: 10 }}>
                {/* Hero Section */}
                <section className='min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8'>
                    <div className='max-w-6xl mx-auto text-center'>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                        >
                            {/* Main Title */}
                            <h1 className='text-7xl sm:text-8xl md:text-9xl font-bold mb-6'>
                                <span
                                    className='bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent'
                                    style={{
                                        filter: 'drop-shadow(0 0 30px rgba(0, 212, 255, 0.5))',
                                    }}
                                >
                                    NextGenX
                                </span>
                            </h1>

                            {/* Subtitle */}
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className='text-2xl sm:text-3xl md:text-4xl text-white/90 mb-4 font-light'
                            >
                                Innovation Meets Excellence
                            </motion.p>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.7 }}
                                className='text-lg sm:text-xl text-cyan-300/80 mb-12 italic'
                            >
                                Explore the Future of Digital Experience
                            </motion.p>

                            {/* CTA Button */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.9 }}
                            >
                                <Link
                                    href='#platforms'
                                    className='inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-cyan-500/50'
                                >
                                    Discover More
                                    <ArrowRight size={24} className='group-hover:translate-x-2 transition-transform' />
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>

                {/* Platforms Section */}
                <section id='platforms' className='min-h-screen py-20 px-4 sm:px-6 lg:px-8'>
                    <div className='max-w-6xl mx-auto'>
                        {/* Section Header */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className='text-center mb-16'
                        >
                            <h2 className='text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'>
                                Our Platforms
                            </h2>
                            <p className='text-xl text-white/80'>
                                Connect with us across all channels
                            </p>
                        </motion.div>

                        {/* Platform Cards Grid */}
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-20'>
                            {/* YouTube Card */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                            >
                                <Link
                                    href='/youtube'
                                    className='group relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-500/10 to-purple-600/10 backdrop-blur-xl border-2 border-pink-400/20 p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/30 hover:border-pink-400/50 block'
                                >
                                    <div className='flex items-start gap-4 mb-4'>
                                        <div className='p-4 rounded-full bg-pink-500/20 backdrop-blur-sm group-hover:bg-pink-500/30 transition-colors'>
                                            <Youtube size={32} className='text-pink-400' />
                                        </div>
                                        <div>
                                            <h3 className='text-2xl font-bold text-white mb-2'>YouTube Channel</h3>
                                            <p className='text-white/70'>Watch our latest videos and tutorials</p>
                                        </div>
                                    </div>
                                    <div className='flex items-center gap-2 text-pink-400 font-semibold group-hover:gap-4 transition-all'>
                                        Explore Videos
                                        <ArrowRight size={20} className='group-hover:translate-x-2 transition-transform' />
                                    </div>
                                </Link>
                            </motion.div>

                            {/* Instagram Card */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <Link
                                    href='/instagram'
                                    className='group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-500/10 to-pink-600/10 backdrop-blur-xl border-2 border-purple-400/20 p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 hover:border-purple-400/50 block'
                                >
                                    <div className='flex items-start gap-4 mb-4'>
                                        <div className='p-4 rounded-full bg-purple-500/20 backdrop-blur-sm group-hover:bg-purple-500/30 transition-colors'>
                                            <Instagram size={32} className='text-purple-400' />
                                        </div>
                                        <div>
                                            <h3 className='text-2xl font-bold text-white mb-2'>Instagram</h3>
                                            <p className='text-white/70'>Follow our creative journey</p>
                                        </div>
                                    </div>
                                    <div className='flex items-center gap-2 text-purple-400 font-semibold group-hover:gap-4 transition-all'>
                                        View Gallery
                                        <ArrowRight size={20} className='group-hover:translate-x-2 transition-transform' />
                                    </div>
                                </Link>
                            </motion.div>

                            {/* Play Store Card */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                            >
                                <Link
                                    href='/playstore'
                                    className='group relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-500/10 to-teal-600/10 backdrop-blur-xl border-2 border-green-400/20 p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/30 hover:border-green-400/50 block'
                                >
                                    <div className='flex items-start gap-4 mb-4'>
                                        <div className='p-4 rounded-full bg-green-500/20 backdrop-blur-sm group-hover:bg-green-500/30 transition-colors'>
                                            <Smartphone size={32} className='text-green-400' />
                                        </div>
                                        <div>
                                            <h3 className='text-2xl font-bold text-white mb-2'>Play Store Apps</h3>
                                            <p className='text-white/70'>Download our mobile applications</p>
                                        </div>
                                    </div>
                                    <div className='flex items-center gap-2 text-green-400 font-semibold group-hover:gap-4 transition-all'>
                                        Get Apps
                                        <ArrowRight size={20} className='group-hover:translate-x-2 transition-transform' />
                                    </div>
                                </Link>
                            </motion.div>

                            {/* Tools Card */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                <Link
                                    href='/tools'
                                    className='group relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500/10 to-cyan-600/10 backdrop-blur-xl border-2 border-blue-400/20 p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30 hover:border-blue-400/50 block'
                                >
                                    <div className='flex items-start gap-4 mb-4'>
                                        <div className='p-4 rounded-full bg-blue-500/20 backdrop-blur-sm group-hover:bg-blue-500/30 transition-colors'>
                                            <Wrench size={32} className='text-blue-400' />
                                        </div>
                                        <div>
                                            <h3 className='text-2xl font-bold text-white mb-2'>Developer Tools</h3>
                                            <p className='text-white/70'>Explore our development resources</p>
                                        </div>
                                    </div>
                                    <div className='flex items-center gap-2 text-blue-400 font-semibold group-hover:gap-4 transition-all'>
                                        Browse Tools
                                        <ArrowRight size={20} className='group-hover:translate-x-2 transition-transform' />
                                    </div>
                                </Link>
                            </motion.div>
                        </div>

                        {/* Mission Statement */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className='backdrop-blur-xl bg-white/5 rounded-3xl p-10 md:p-14 border-2 border-cyan-400/20 shadow-2xl mb-16'
                        >
                            <h3 className='text-4xl md:text-5xl font-bold mb-6 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'>
                                Our Mission
                            </h3>
                            <p className='text-lg md:text-xl text-white/90 leading-relaxed text-center'>
                                At NextGenX, we're committed to pushing the boundaries of innovation and creativity.
                                Our mission is to deliver exceptional digital experiences that inspire, educate, and empower
                                our community. Join us as we shape the future of technology together.
                            </p>
                        </motion.div>

                        {/* Call to Action */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className='text-center'
                        >
                            <h3 className='text-4xl md:text-5xl font-bold mb-6 text-white'>
                                Ready to Start Your Journey?
                            </h3>
                            <p className='text-lg md:text-xl text-white/80 mb-8'>
                                Connect with us across all platforms and be part of the NextGenX community
                            </p>
                            <div className='flex flex-wrap gap-4 justify-center'>
                                <a
                                    href={SOCIAL_LINKS.youtube}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-pink-500/50 flex items-center gap-3'
                                >
                                    <Youtube size={24} />
                                    Subscribe on YouTube
                                </a>
                                <a
                                    href={SOCIAL_LINKS.instagram}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50 flex items-center gap-3'
                                >
                                    <Instagram size={24} />
                                    Follow on Instagram
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
        </div>
    );
}
