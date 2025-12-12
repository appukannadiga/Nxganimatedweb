'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Youtube, Instagram, Smartphone } from 'lucide-react';
import { SOCIAL_LINKS, NAV_LINKS } from '@/lib/constants';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-black/50 glass-dark border-t border-white/10 mt-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold gradient-text">NextGenX</h3>
                        <p className="text-gray-400 text-sm">
                            Exploring the future of technology and innovation
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">Quick Links</h4>
                        <ul className="space-y-2">
                            {NAV_LINKS.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        href={link.path}
                                        className="text-gray-400 hover:text-neon-blue transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">Connect With Us</h4>
                        <div className="flex space-x-4">
                            <motion.a
                                href={SOCIAL_LINKS.youtube}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-3 rounded-full glass hover:neon-border transition-all"
                                aria-label="YouTube"
                            >
                                <Youtube size={24} className="text-red-500" />
                            </motion.a>
                            <motion.a
                                href={SOCIAL_LINKS.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-3 rounded-full glass hover:neon-border transition-all"
                                aria-label="Instagram"
                            >
                                <Instagram size={24} className="text-pink-500" />
                            </motion.a>
                            <motion.a
                                href={SOCIAL_LINKS.playstore}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-3 rounded-full glass hover:neon-border transition-all"
                                aria-label="Play Store"
                            >
                                <Smartphone size={24} className="text-green-500" />
                            </motion.a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-8 border-t border-white/10 text-center">
                    <p className="text-gray-400 text-sm">
                        © {currentYear} NextGenX. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
