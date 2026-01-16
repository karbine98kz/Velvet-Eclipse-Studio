import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TestimonialsSection({ testimonials }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const filteredTestimonials = testimonials?.filter(t => t.featured) || testimonials || [];

    useEffect(() => {
        if (filteredTestimonials.length <= 1) return;
        
        const interval = setInterval(() => {
            setDirection(1);
            setCurrentIndex((prev) => (prev + 1) % filteredTestimonials.length);
        }, 6000);
        
        return () => clearInterval(interval);
    }, [filteredTestimonials.length]);

    const navigate = (dir) => {
        setDirection(dir);
        setCurrentIndex((prev) => {
            if (dir === 1) return (prev + 1) % filteredTestimonials.length;
            return prev === 0 ? filteredTestimonials.length - 1 : prev - 1;
        });
    };

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 100 : -100,
            opacity: 0
        }),
        center: {
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            x: direction < 0 ? 100 : -100,
            opacity: 0
        })
    };

    if (!filteredTestimonials.length) return null;

    const current = filteredTestimonials[currentIndex];

    return (
        <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-purple-500/5 rounded-full blur-3xl" />
            
            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
                        Testimonials
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        What Our Clients Say
                    </h2>
                </motion.div>

                <div className="relative">
                    {/* Quote icon */}
                    <Quote className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 text-purple-500/20" />

                    <div className="min-h-[300px] flex items-center justify-center">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.4 }}
                                className="text-center"
                            >
                                {/* Stars */}
                                <div className="flex justify-center gap-1 mb-8">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-6 h-6 ${
                                                i < (current?.rating || 5)
                                                    ? 'text-yellow-400 fill-yellow-400'
                                                    : 'text-slate-600'
                                            }`}
                                        />
                                    ))}
                                </div>

                                {/* Testimonial text */}
                                <p className="text-xl md:text-2xl text-slate-200 leading-relaxed mb-8 italic">
                                    "{current?.testimonial_text}"
                                </p>

                                {/* Client info */}
                                <div className="flex items-center justify-center gap-4">
                                    {current?.client_photo ? (
                                        <img
                                            src={current.client_photo}
                                            alt={current.client_name}
                                            className="w-14 h-14 rounded-full object-cover border-2 border-purple-500"
                                        />
                                    ) : (
                                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl">
                                            {current?.client_name?.[0] || 'C'}
                                        </div>
                                    )}
                                    <div className="text-left">
                                        <p className="text-white font-semibold text-lg">
                                            {current?.client_name}
                                        </p>
                                        {current?.client_company && (
                                            <p className="text-slate-400 text-sm">
                                                {current.client_company}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation */}
                    {filteredTestimonials.length > 1 && (
                        <>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => navigate(-1)}
                                className="absolute left-0 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 rounded-full"
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => navigate(1)}
                                className="absolute right-0 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 rounded-full"
                            >
                                <ChevronRight className="w-6 h-6" />
                            </Button>

                            {/* Dots */}
                            <div className="flex justify-center gap-2 mt-8">
                                {filteredTestimonials.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => {
                                            setDirection(index > currentIndex ? 1 : -1);
                                            setCurrentIndex(index);
                                        }}
                                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                            index === currentIndex
                                                ? 'bg-purple-500 w-8'
                                                : 'bg-slate-600 hover:bg-slate-500'
                                        }`}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}