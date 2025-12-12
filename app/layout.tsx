import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BottomNavBar from '@/components/ui/bottom-nav-bar';
import PageTransition from '@/components/PageTransition';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'NextGenX - Explore the Future',
    description: 'Interactive 3D website showcasing NextGenX content, apps, and innovative experiences',
    keywords: ['NextGenX', 'Interactive', '3D', 'Technology', 'Innovation'],
    authors: [{ name: 'NextGenX Team' }],
    openGraph: {
        title: 'NextGenX - Explore the Future',
        description: 'Interactive 3D website showcasing NextGenX content, apps, and innovative experiences',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes" />
            </head>
            <body className={inter.className}>
                <Navigation />
                <main className="min-h-screen">
                    <PageTransition>
                        {children}
                    </PageTransition>
                </main>
                <Footer />
                <BottomNavBar stickyBottom={true} defaultIndex={0} />
            </body>
        </html>
    );
}
