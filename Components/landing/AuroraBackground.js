import React from 'react';
import { motion } from 'framer-motion';

export default function AuroraBackground() {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
            {/* Base dark gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950" />
            
            {/* Aurora layer 1 - Large flowing shape */}
            <motion.div
                className="absolute top-0 left-0 w-full h-full"
                animate={{
                    background: [
                        'radial-gradient(ellipse 80% 50% at 20% 40%, rgba(120, 0, 255, 0.15) 0%, transparent 50%)',
                        'radial-gradient(ellipse 80% 50% at 80% 60%, rgba(120, 0, 255, 0.15) 0%, transparent 50%)',
                        'radial-gradient(ellipse 80% 50% at 40% 30%, rgba(120, 0, 255, 0.15) 0%, transparent 50%)',
                        'radial-gradient(ellipse 80% 50% at 20% 40%, rgba(120, 0, 255, 0.15) 0%, transparent 50%)',
                    ],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Aurora layer 2 - Pink wave */}
            <motion.div
                className="absolute top-0 left-0 w-full h-full"
                animate={{
                    background: [
                        'radial-gradient(ellipse 60% 40% at 70% 20%, rgba(236, 72, 153, 0.12) 0%, transparent 50%)',
                        'radial-gradient(ellipse 60% 40% at 30% 70%, rgba(236, 72, 153, 0.12) 0%, transparent 50%)',
                        'radial-gradient(ellipse 60% 40% at 60% 50%, rgba(236, 72, 153, 0.12) 0%, transparent 50%)',
                        'radial-gradient(ellipse 60% 40% at 70% 20%, rgba(236, 72, 153, 0.12) 0%, transparent 50%)',
                    ],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
            
            {/* Aurora layer 3 - Cyan accent */}
            <motion.div
                className="absolute top-0 left-0 w-full h-full"
                animate={{
                    background: [
                        'radial-gradient(ellipse 50% 60% at 80% 80%, rgba(34, 211, 238, 0.08) 0%, transparent 50%)',
                        'radial-gradient(ellipse 50% 60% at 20% 20%, rgba(34, 211, 238, 0.08) 0%, transparent 50%)',
                        'radial-gradient(ellipse 50% 60% at 50% 60%, rgba(34, 211, 238, 0.08) 0%, transparent 50%)',
                        'radial-gradient(ellipse 50% 60% at 80% 80%, rgba(34, 211, 238, 0.08) 0%, transparent 50%)',
                    ],
                }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
            />
            
            {/* Floating orbs */}
            <motion.div
                className="absolute w-96 h-96 rounded-full bg-purple-600/10 blur-3xl"
                animate={{
                    x: ['-10%', '60%', '30%', '-10%'],
                    y: ['10%', '40%', '70%', '10%'],
                    scale: [1, 1.3, 0.9, 1],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <motion.div
                className="absolute w-80 h-80 rounded-full bg-pink-500/10 blur-3xl"
                animate={{
                    x: ['80%', '20%', '50%', '80%'],
                    y: ['60%', '20%', '80%', '60%'],
                    scale: [1.2, 0.8, 1.1, 1.2],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <motion.div
                className="absolute w-64 h-64 rounded-full bg-violet-500/10 blur-3xl"
                animate={{
                    x: ['40%', '70%', '10%', '40%'],
                    y: ['80%', '30%', '50%', '80%'],
                    scale: [0.9, 1.2, 1, 0.9],
                }}
                transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Grid overlay */}
            <div 
                className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '100px 100px'
                }}
            />
            
            {/* Vignette effect */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,6,23,0.4)_100%)]" />
        </div>
    );
}