'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Instagram, ExternalLink } from 'lucide-react';
import { SOCIAL_LINKS } from '@/lib/constants';
import { LighthouseBackground } from '@/components/LighthouseBackground';

export default function InstagramPage() {
    useEffect(() => {
        // Load Instagram embed script
        const script = document.createElement('script');
        script.src = 'https://www.instagram.com/embed.js';
        script.async = true;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    return (
        <div className='relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 overflow-hidden'>
            {/* Interactive Lighthouse Background */}
            <LighthouseBackground />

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
                        <Instagram size={64} className='text-pink-400' />
                    </div>
                    <h1 className='text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400 bg-clip-text text-transparent'>
                        @nexgenxplorerr
                    </h1>
                    <p className='text-xl text-white/80 max-w-2xl mx-auto mb-8'>
                        Follow our creative journey through stunning visuals and inspiring moments
                    </p>
                    <a
                        href='https://www.instagram.com/nexgenxplorerr/'
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-110 shadow-2xl hover:shadow-pink-500/50'
                    >
                        <Instagram size={24} />
                        Follow on Instagram
                        <ExternalLink size={20} />
                    </a>
                </motion.div>

                {/* Instagram Feed Embed */}
                <div className='max-w-7xl mx-auto mb-16'>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className='backdrop-blur-xl bg-white/5 rounded-3xl p-8 border-2 border-pink-400/20 shadow-2xl'
                    >
                        <h2 className='text-3xl font-bold text-center mb-8 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent'>
                            Latest Posts
                        </h2>

                        {/* Instagram Profile Embed */}
                        <div className='flex justify-center'>
                            <blockquote
                                className='instagram-media'
                                data-instgrm-permalink='https://www.instagram.com/nexgenxplorerr/?utm_source=ig_embed&amp;utm_campaign=loading'
                                data-instgrm-version='14'
                                style={{
                                    background: '#FFF',
                                    border: 0,
                                    borderRadius: '3px',
                                    boxShadow: '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)',
                                    margin: '1px',
                                    maxWidth: '540px',
                                    minWidth: '326px',
                                    padding: 0,
                                    width: 'calc(100% - 2px)',
                                }}
                            >
                                <div style={{ padding: '16px' }}>
                                    <a
                                        href='https://www.instagram.com/nexgenxplorerr/?utm_source=ig_embed&amp;utm_campaign=loading'
                                        style={{
                                            background: '#FFFFFF',
                                            lineHeight: 0,
                                            padding: '0 0',
                                            textAlign: 'center',
                                            textDecoration: 'none',
                                            width: '100%',
                                        }}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                    >
                                        View this profile on Instagram
                                    </a>
                                </div>
                            </blockquote>
                        </div>
                    </motion.div>
                </div>

                {/* Gallery Section - Manual Posts */}
                <div className='max-w-7xl mx-auto mb-16'>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <h2 className='text-4xl font-bold text-center mb-12 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent'>
                            Featured Content
                        </h2>

                        <div className='text-center backdrop-blur-xl bg-white/5 rounded-3xl p-12 border-2 border-purple-400/20 shadow-2xl'>
                            <Instagram size={80} className='mx-auto mb-6 text-pink-400' />
                            <h3 className='text-3xl font-bold text-white mb-4'>
                                Explore Our Full Gallery
                            </h3>
                            <p className='text-xl text-white/70 mb-8 max-w-2xl mx-auto'>
                                Visit our Instagram profile to see all our latest posts, stories, and creative content. Join our growing community!
                            </p>
                            <a
                                href='https://www.instagram.com/nexgenxplorerr/'
                                target='_blank'
                                rel='noopener noreferrer'
                                className='inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-rose-500 hover:from-pink-600 hover:via-purple-600 hover:to-rose-600 rounded-full font-semibold text-xl transition-all duration-300 hover:scale-110 shadow-2xl hover:shadow-pink-500/50'
                            >
                                <Instagram size={32} />
                                View Full Profile
                                <ExternalLink size={24} />
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className='text-center'
                >
                    <div className='backdrop-blur-xl bg-white/5 rounded-3xl p-10 md:p-14 border-2 border-pink-400/20 shadow-2xl max-w-4xl mx-auto'>
                        <h2 className='text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent'>
                            Join Our Community
                        </h2>
                        <p className='text-lg md:text-xl text-white/80 mb-8'>
                            Follow us on Instagram for daily inspiration, behind-the-scenes content, and exclusive updates
                        </p>
                        <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
                            <a
                                href='https://www.instagram.com/nexgenxplorerr/'
                                target='_blank'
                                rel='noopener noreferrer'
                                className='inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-110 shadow-2xl hover:shadow-pink-500/50'
                            >
                                <Instagram size={28} />
                                Follow Now
                            </a>
                            <a
                                href='https://www.instagram.com/nexgenxplorerr/?igsh=YWV0ZHRuZDZ0M2V3'
                                target='_blank'
                                rel='noopener noreferrer'
                                className='inline-flex items-center gap-3 px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/20 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-110 shadow-xl'
                            >
                                <ExternalLink size={24} />
                                Open in App
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
