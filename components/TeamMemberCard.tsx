'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Instagram } from 'lucide-react';
import Image from 'next/image';

interface TeamMemberCardProps {
    name: string;
    role: string;
    instagram: string;
    image: string;
    index: number;
}

export default function TeamMemberCard({
    name,
    role,
    instagram,
    image,
    index
}: TeamMemberCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
            className="glass p-8 rounded-3xl hover:neon-border transition-all card-3d group"
        >
            {/* Profile Image */}
            <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden neon-border">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center">
                    <div className="text-6xl font-bold gradient-text">
                        {name.split(' ').map(n => n[0]).join('')}
                    </div>
                </div>
            </div>

            {/* Member Info */}
            <div className="text-center">
                <h3 className="text-2xl font-bold mb-2 gradient-text">{name}</h3>
                <p className="text-gray-400 mb-6">{role}</p>

                {/* Instagram Link */}
                <Link
                    href={instagram}
                    target="_blank"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-full font-semibold transition-all hover:shadow-lg hover:shadow-pink-600/50"
                >
                    <Instagram size={20} />
                    Follow on Instagram
                </Link>
            </div>

            {/* Animated Background Effect */}
            <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-neon-purple/5 rounded-3xl" />
            </div>
        </motion.div>
    );
}
