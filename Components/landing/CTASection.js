import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function CTASection() {
    return (
        <section className="py-24 bg-slate-950 relative overflow-hidden">
            {/* Animated gradient background */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-900/40 via-pink-900/40 to-purple-900/40"
                animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                style={{ backgroundSize: '200% 200%' }}
            />
            
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl" />

            <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8">
                        <Zap className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-slate-200">Let's Create Something Amazing</span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        Ready to Transform
                        <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Your Vision?
                        </span>
                    </h2>

                    <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                        Let's collaborate and bring your creative ideas to life. Your dream project is just one conversation away.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to={createPageUrl("Contact")}>
                            <Button
                                size="lg"
                                className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-6 text-lg rounded-full shadow-xl transition-all duration-300 hover:scale-105"
                            >
                                Get In Touch
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </Link>
                        <Link to={createPageUrl("About")}>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105"
                            >
                                Learn More About Us
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}