import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function InteractiveSkull() {
    const containerRef = useRef(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!containerRef.current) return;
            
            const rect = containerRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = (e.clientX - centerX) / rect.width;
            const deltaY = (e.clientY - centerY) / rect.height;
            
            setRotation({
                x: deltaY * 20,
                y: deltaX * 30
            });
            
            setEyePosition({
                x: deltaX * 8,
                y: deltaY * 5
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div ref={containerRef} className="relative w-64 h-64 md:w-80 md:h-80">
            <motion.div
                className="w-full h-full"
                animate={{
                    rotateX: -rotation.x,
                    rotateY: rotation.y,
                }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
            >
                {/* Skull SVG with gradients */}
                <svg
                    viewBox="0 0 200 200"
                    className="w-full h-full drop-shadow-2xl"
                    style={{ filter: 'drop-shadow(0 0 30px rgba(168, 85, 247, 0.5))' }}
                >
                    <defs>
                        {/* Main skull gradient */}
                        <linearGradient id="skullGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#a855f7">
                                <animate attributeName="stop-color" values="#a855f7;#ec4899;#8b5cf6;#a855f7" dur="4s" repeatCount="indefinite" />
                            </stop>
                            <stop offset="50%" stopColor="#ec4899">
                                <animate attributeName="stop-color" values="#ec4899;#8b5cf6;#a855f7;#ec4899" dur="4s" repeatCount="indefinite" />
                            </stop>
                            <stop offset="100%" stopColor="#8b5cf6">
                                <animate attributeName="stop-color" values="#8b5cf6;#a855f7;#ec4899;#8b5cf6" dur="4s" repeatCount="indefinite" />
                            </stop>
                        </linearGradient>
                        
                        {/* Eye glow gradient */}
                        <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#f472b6" />
                            <stop offset="100%" stopColor="#9333ea" />
                        </radialGradient>
                        
                        {/* Shadow gradient */}
                        <linearGradient id="shadowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="rgba(0,0,0,0)" />
                            <stop offset="100%" stopColor="rgba(0,0,0,0.3)" />
                        </linearGradient>
                    </defs>
                    
                    {/* Skull cranium */}
                    <ellipse
                        cx="100"
                        cy="85"
                        rx="60"
                        ry="55"
                        fill="url(#skullGradient)"
                        stroke="url(#skullGradient)"
                        strokeWidth="2"
                    />
                    
                    {/* Skull face/jaw area */}
                    <path
                        d="M55 95 Q55 140 70 155 L80 165 Q100 175 120 165 L130 155 Q145 140 145 95"
                        fill="url(#skullGradient)"
                        stroke="url(#skullGradient)"
                        strokeWidth="2"
                    />
                    
                    {/* Left eye socket */}
                    <ellipse
                        cx="75"
                        cy="90"
                        rx="18"
                        ry="20"
                        fill="#0f172a"
                    />
                    
                    {/* Right eye socket */}
                    <ellipse
                        cx="125"
                        cy="90"
                        rx="18"
                        ry="20"
                        fill="#0f172a"
                    />
                    
                    {/* Left eye (follows cursor) */}
                    <motion.ellipse
                        cx={75 + eyePosition.x}
                        cy={90 + eyePosition.y}
                        rx="8"
                        ry="10"
                        fill="url(#eyeGlow)"
                        animate={{
                            cx: 75 + eyePosition.x,
                            cy: 90 + eyePosition.y,
                        }}
                    >
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite" />
                    </motion.ellipse>
                    
                    {/* Right eye (follows cursor) */}
                    <motion.ellipse
                        cx={125 + eyePosition.x}
                        cy={90 + eyePosition.y}
                        rx="8"
                        ry="10"
                        fill="url(#eyeGlow)"
                        animate={{
                            cx: 125 + eyePosition.x,
                            cy: 90 + eyePosition.y,
                        }}
                    >
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite" />
                    </motion.ellipse>
                    
                    {/* Eye shine */}
                    <circle cx={72 + eyePosition.x} cy={87 + eyePosition.y} r="2" fill="white" opacity="0.8" />
                    <circle cx={122 + eyePosition.x} cy={87 + eyePosition.y} r="2" fill="white" opacity="0.8" />
                    
                    {/* Nose cavity */}
                    <path
                        d="M95 105 L100 125 L105 105 Q100 100 95 105"
                        fill="#0f172a"
                    />
                    
                    {/* Teeth */}
                    <g fill="url(#skullGradient)" opacity="0.9">
                        <rect x="72" y="145" width="8" height="12" rx="2" />
                        <rect x="82" y="145" width="8" height="14" rx="2" />
                        <rect x="92" y="145" width="8" height="14" rx="2" />
                        <rect x="102" y="145" width="8" height="14" rx="2" />
                        <rect x="112" y="145" width="8" height="14" rx="2" />
                        <rect x="122" y="145" width="8" height="12" rx="2" />
                    </g>
                    
                    {/* Teeth gaps */}
                    <g fill="#0f172a">
                        <rect x="80" y="145" width="2" height="12" />
                        <rect x="90" y="145" width="2" height="14" />
                        <rect x="100" y="145" width="2" height="14" />
                        <rect x="110" y="145" width="2" height="14" />
                        <rect x="120" y="145" width="2" height="12" />
                    </g>
                    
                    {/* Cheekbones highlight */}
                    <ellipse cx="55" cy="100" rx="8" ry="15" fill="url(#skullGradient)" opacity="0.6" />
                    <ellipse cx="145" cy="100" rx="8" ry="15" fill="url(#skullGradient)" opacity="0.6" />
                    
                    {/* Temple details */}
                    <circle cx="45" cy="75" r="5" fill="url(#skullGradient)" opacity="0.4" />
                    <circle cx="155" cy="75" r="5" fill="url(#skullGradient)" opacity="0.4" />
                </svg>
            </motion.div>
            
            {/* Glow effect beneath skull */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-8 bg-gradient-to-r from-purple-500/50 via-pink-500/50 to-violet-500/50 blur-2xl rounded-full" />
        </div>
    );
}