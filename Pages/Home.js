import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import LoadingAnimation from '@/components/landing/LoadingAnimation';
import InteractiveSkull from '@/components/landing/InteractiveSkull';
import AuroraBackground from '@/components/landing/AuroraBackground';
import Navbar from '@/components/shared/Navbar';

export default function Home() {
    const [loadingComplete, setLoadingComplete] = useState(false);

    return (
        <div className="min-h-screen bg-slate-950 relative overflow-hidden">
            <LoadingAnimation onComplete={() => setLoadingComplete(true)} />
            
            {loadingComplete && (
                <>
                    <AuroraBackground />
                    <Navbar />
                    
                    <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
                        <motion.div
                            className="text-center"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                        >
                            {/* Interactive Skull */}
                            <motion.div
                                className="mb-8"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                            >
                                <InteractiveSkull />
                            </motion.div>
                            
                            {/* Brand Name */}
                            <motion.h1
                                className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.6 }}
                            >
                                <span className="block">Velvet Eclipse</span>
                                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
                                    Studio
                                </span>
                            </motion.h1>
                            
                            {/* Tagline */}
                            <motion.p
                                className="text-lg md:text-xl text-slate-300 max-w-xl mx-auto mb-8"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7, duration: 0.6 }}
                            >
                                Where Vision Meets Design Excellence
                            </motion.p>
                            
                            {/* CTA Buttons */}
                            <motion.div
                                className="flex flex-col sm:flex-row gap-4 justify-center"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.9, duration: 0.6 }}
                            >
                                <Link to={createPageUrl("Portfolio")}>
                                    <motion.button
                                        className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium rounded-full shadow-lg shadow-purple-500/25 transition-all duration-300 flex items-center gap-2"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        View Our Work
                                        <ArrowRight className="w-5 h-5" />
                                    </motion.button>
                                </Link>
                                <Link to={createPageUrl("Contact")}>
                                    <motion.button
                                        className="px-8 py-4 border border-white/20 text-white hover:bg-white/10 font-medium rounded-full backdrop-blur-sm transition-all duration-300"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        Get In Touch
                                    </motion.button>
                                </Link>
                            </motion.div>
                        </motion.div>
                        
                    </main>
                </>
            )}
        </div>
    );
}