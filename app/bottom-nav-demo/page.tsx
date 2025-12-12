'use client';

import BottomNavBar from '@/components/ui/bottom-nav-bar';

export default function BottomNavDemo() {
    return (
        <div className='min-h-screen bg-black flex flex-col items-center justify-center p-8'>
            <div className='max-w-4xl w-full space-y-12'>
                {/* Header */}
                <div className='text-center space-y-4'>
                    <h1 className='text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'>
                        Bottom Navigation Bar
                    </h1>
                    <p className='text-white/70 text-lg'>
                        A beautiful, animated bottom navigation component with smooth transitions
                    </p>
                </div>

                {/* Demo Content */}
                <div className='backdrop-blur-xl bg-white/5 rounded-3xl p-10 border-2 border-cyan-400/20 shadow-2xl'>
                    <h2 className='text-2xl font-bold text-white mb-6'>Interactive Demo</h2>
                    <p className='text-white/80 mb-8'>
                        Click on any navigation item below to see the smooth animation and label expansion.
                    </p>

                    {/* Features List */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-8'>
                        <div className='flex items-start gap-3'>
                            <div className='w-2 h-2 rounded-full bg-cyan-400 mt-2' />
                            <div>
                                <h3 className='text-white font-semibold'>Smooth Animations</h3>
                                <p className='text-white/60 text-sm'>Framer Motion powered transitions</p>
                            </div>
                        </div>
                        <div className='flex items-start gap-3'>
                            <div className='w-2 h-2 rounded-full bg-cyan-400 mt-2' />
                            <div>
                                <h3 className='text-white font-semibold'>Responsive Design</h3>
                                <p className='text-white/60 text-sm'>Works perfectly on all screen sizes</p>
                            </div>
                        </div>
                        <div className='flex items-start gap-3'>
                            <div className='w-2 h-2 rounded-full bg-cyan-400 mt-2' />
                            <div>
                                <h3 className='text-white font-semibold'>Dark Mode Ready</h3>
                                <p className='text-white/60 text-sm'>Supports light and dark themes</p>
                            </div>
                        </div>
                        <div className='flex items-start gap-3'>
                            <div className='w-2 h-2 rounded-full bg-cyan-400 mt-2' />
                            <div>
                                <h3 className='text-white font-semibold'>Accessible</h3>
                                <p className='text-white/60 text-sm'>ARIA labels and keyboard support</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Component Props */}
                <div className='backdrop-blur-xl bg-white/5 rounded-3xl p-10 border-2 border-purple-400/20 shadow-2xl'>
                    <h2 className='text-2xl font-bold text-white mb-6'>Component Props</h2>
                    <div className='space-y-4'>
                        <div className='flex flex-col gap-2'>
                            <code className='text-cyan-400 font-mono text-sm'>className?: string</code>
                            <p className='text-white/70 text-sm'>Additional CSS classes to apply</p>
                        </div>
                        <div className='flex flex-col gap-2'>
                            <code className='text-cyan-400 font-mono text-sm'>defaultIndex?: number</code>
                            <p className='text-white/70 text-sm'>Initial active tab index (default: 0)</p>
                        </div>
                        <div className='flex flex-col gap-2'>
                            <code className='text-cyan-400 font-mono text-sm'>stickyBottom?: boolean</code>
                            <p className='text-white/70 text-sm'>
                                Fix the navigation to the bottom of the screen (default: false)
                            </p>
                        </div>
                    </div>
                </div>

                {/* Usage Example */}
                <div className='backdrop-blur-xl bg-white/5 rounded-3xl p-10 border-2 border-pink-400/20 shadow-2xl'>
                    <h2 className='text-2xl font-bold text-white mb-6'>Usage Example</h2>
                    <pre className='bg-black/50 p-6 rounded-xl overflow-x-auto'>
                        <code className='text-sm text-cyan-300 font-mono'>
                            {`import BottomNavBar from '@/components/ui/bottom-nav-bar';

export default function MyPage() {
  return (
    <div>
      <BottomNavBar 
        defaultIndex={0}
        stickyBottom={true}
      />
    </div>
  );
}`}
                        </code>
                    </pre>
                </div>
            </div>

            {/* Bottom Navigation - Sticky */}
            <BottomNavBar stickyBottom={true} defaultIndex={0} />
        </div>
    );
}
