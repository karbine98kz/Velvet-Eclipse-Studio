import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingAnimation({ onComplete }) {
    const [showLoader, setShowLoader] = useState(true);
    const brandName = "Velvet Eclipse Studio";
    
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowLoader(false);
            setTimeout(onComplete, 500);
        }, 3000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {showLoader && (
                <motion.div
                    className="fixed inset-0 z-[100] bg-slate-950 flex items-center justify-center"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Aurora background */}
                    <div className="absolute inset-0 overflow-hidden">
                        <motion.div
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-purple-600/30 via-pink-500/30 to-violet-600/30 rounded-full blur-3xl"
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 180, 360],
                            }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        />
                    </div>

                    <div className="relative z-10 text-center">
                        <div className="flex justify-center mb-8">
                            {brandName.split('').map((char, index) => (
                                <motion.span
                                    key={index}
                                    className={`text-4xl md:text-6xl font-bold ${
                                        char === ' ' ? 'mx-2' : ''
                                    } ${
                                        index < 6 ? 'text-white' : 
                                        index < 13 ? 'bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent' : 
                                        'text-slate-400'
                                    }`}
                                    initial={{ opacity: 0, y: 50 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.3,
                                        delay: index * 0.08,
                                        ease: "easeOut"
                                    }}
                                >
                                    {char === ' ' ? '\u00A0' : char}
                                </motion.span>
                            ))}
                        </div>
                        
                        <motion.div
                            className="flex justify-center gap-2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 2 }}
                        >
                            {[0, 1, 2].map((i) => (
                                <motion.div
                                    key={i}
                                    className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                                    animate={{
                                        scale: [1, 1.5, 1],
                                        opacity: [0.5, 1, 0.5],
                                    }}
                                    transition={{
                                        duration: 0.8,
                                        repeat: Infinity,
                                        delay: i * 0.2,
                                    }}
                                />
                            ))}
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}