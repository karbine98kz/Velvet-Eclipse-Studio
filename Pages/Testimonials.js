import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/landing/Footer';
import AuroraBackground from '@/components/landing/AuroraBackground';

export default function Testimonials() {
    const { data: testimonials, isLoading } = useQuery({
        queryKey: ['testimonials'],
        queryFn: () => base44.entities.Testimonial.list('-created_date'),
        initialData: []
    });

    const { data: settings } = useQuery({
        queryKey: ['site-settings'],
        queryFn: async () => {
            const list = await base44.entities.SiteSettings.list('-created_date', 1);
            return list[0] || {};
        },
        initialData: {}
    });

    return (
        <div className="min-h-screen bg-slate-950 relative">
            <AuroraBackground />
            <Navbar />
            
            {/* Hero */}
            <section className="pt-32 pb-16 px-6 relative z-10">
                <div className="max-w-6xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
                            Client Love
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                            Testimonials
                        </h1>
                        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                            Hear what our amazing clients have to say about working with us
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Testimonials Grid */}
            <section className="px-6 pb-24 relative z-10">
                <div className="max-w-6xl mx-auto">
                    {isLoading ? (
                        <div className="grid md:grid-cols-2 gap-8">
                            {[...Array(4)].map((_, i) => (
                                <div key={i} className="h-64 bg-slate-800 rounded-2xl animate-pulse" />
                            ))}
                        </div>
                    ) : testimonials?.length > 0 ? (
                        <div className="grid md:grid-cols-2 gap-8">
                            {testimonials.map((testimonial, index) => (
                                <motion.div
                                    key={testimonial.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <Card className="bg-slate-900/50 border-slate-700/50 h-full hover:border-purple-500/30 transition-all duration-300 backdrop-blur-sm">
                                        <CardContent className="p-8">
                                            {/* Quote icon */}
                                            <Quote className="w-10 h-10 text-purple-500/30 mb-4" />
                                            
                                            {/* Stars */}
                                            <div className="flex gap-1 mb-4">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`w-5 h-5 ${
                                                            i < (testimonial.rating || 5)
                                                                ? 'text-yellow-400 fill-yellow-400'
                                                                : 'text-slate-600'
                                                        }`}
                                                    />
                                                ))}
                                            </div>
                                            
                                            {/* Testimonial text */}
                                            <p className="text-slate-200 text-lg leading-relaxed mb-6 italic">
                                                "{testimonial.testimonial_text}"
                                            </p>
                                            
                                            {/* Client info */}
                                            <div className="flex items-center gap-4 pt-4 border-t border-slate-700/50">
                                                {testimonial.client_photo ? (
                                                    <img
                                                        src={testimonial.client_photo}
                                                        alt={testimonial.client_name}
                                                        className="w-14 h-14 rounded-full object-cover border-2 border-purple-500/50"
                                                    />
                                                ) : (
                                                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl">
                                                        {testimonial.client_name?.[0] || 'C'}
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="text-white font-semibold text-lg">
                                                        {testimonial.client_name}
                                                    </p>
                                                    {testimonial.client_company && (
                                                        <p className="text-slate-400 text-sm">
                                                            {testimonial.client_company}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <Quote className="w-16 h-16 mx-auto mb-4 text-slate-600" />
                            <p className="text-slate-400 text-lg">No testimonials yet.</p>
                        </div>
                    )}
                </div>
            </section>

            <div className="relative z-10">
                <Footer settings={settings} />
            </div>
        </div>
    );
}