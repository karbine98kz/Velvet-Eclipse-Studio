import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Palette, PenTool, Layout } from 'lucide-react';
import { Card } from '@/components/ui/card';

const services = [
    {
        icon: Monitor,
        title: "Web Design",
        description: "Stunning, responsive websites that captivate your audience and drive conversions.",
        gradient: "from-blue-500 to-cyan-500"
    },
    {
        icon: Palette,
        title: "Graphic Design",
        description: "Eye-catching visuals that communicate your brand story with clarity and impact.",
        gradient: "from-purple-500 to-pink-500"
    },
    {
        icon: PenTool,
        title: "Branding",
        description: "Complete brand identity systems that make your business unforgettable.",
        gradient: "from-orange-500 to-red-500"
    },
    {
        icon: Layout,
        title: "UI/UX Design",
        description: "Intuitive interfaces and seamless user experiences that delight customers.",
        gradient: "from-green-500 to-emerald-500"
    }
];

export default function ServicesSection() {
    return (
        <section className="py-24 bg-slate-950 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 to-transparent" />
            
            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
                        What We Do
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Our Services
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        Tailored creative solutions designed to elevate your brand and achieve your business goals
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="bg-slate-900/50 border-slate-800 p-6 h-full hover:bg-slate-900/80 transition-all duration-300 group hover:border-purple-500/50 hover:-translate-y-2">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${service.gradient} p-3 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <service.icon className="w-full h-full text-white" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-slate-400 leading-relaxed">
                                    {service.description}
                                </p>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}