import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Sparkles, Award, Users, Coffee } from 'lucide-react';
import { Card } from '@/components/ui/card';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/landing/Footer';
import AuroraBackground from '@/components/landing/AuroraBackground';

const stats = [
    { icon: Award, value: "50+", label: "Projects Completed" },
    { icon: Users, value: "30+", label: "Happy Clients" },
    { icon: Coffee, value: "1000+", label: "Cups of Coffee" },
];

export default function About() {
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
                            About Us
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                            The Story Behind
                            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Velvet Eclipse Studio
                            </span>
                        </h1>
                    </motion.div>
                </div>
            </section>

            {/* About Section */}
            <section className="px-6 py-16 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Photo */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="relative aspect-square max-w-md mx-auto">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl rotate-6 opacity-20" />
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl -rotate-3 opacity-20" />
                                <div className="relative rounded-3xl overflow-hidden border-2 border-purple-500/20">
                                    <img
                                        src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69668397b4bc9f1ff293fccd/fa1d8d812_myphoto.png"
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                {/* Decorative elements */}
                                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-600 rounded-2xl flex items-center justify-center">
                                    <Sparkles className="w-10 h-10 text-white" />
                                </div>
                            </div>
                        </motion.div>

                        {/* Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                                {settings?.about_title || "Hello, I'm the Creative Mind Behind Velvet Eclipse"}
                            </h2>
                            <div className="space-y-4 text-slate-300 text-lg leading-relaxed">
                                <p>
                                    {settings?.about_description || 
                                    "Welcome to Velvet Eclipse Studio, where creativity meets purpose. As a passionate web designer and graphic artist, I believe that every brand has a unique story waiting to be told through exceptional design."}
                                </p>
                                <p>
                                    With years of experience crafting digital experiences and visual identities, I've dedicated myself to helping businesses stand out in the digital landscape. My approach combines artistic vision with strategic thinking to deliver designs that not only look stunning but also drive real results.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="px-6 py-16 bg-slate-900/30 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <Card className="bg-slate-900/50 border-slate-700 p-8 h-full hover:border-purple-500/50 transition-colors duration-300">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 p-3 mb-6">
                                    <Eye className="w-full h-full text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">My Vision</h3>
                                <p className="text-slate-300 leading-relaxed">
                                    {settings?.vision_statement || 
                                    "To be a beacon of creative excellence, transforming visions into digital realities that inspire, engage, and leave lasting impressions. I envision a world where every business, regardless of size, has access to world-class design that elevates their brand and connects them meaningfully with their audience."}
                                </p>
                            </Card>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <Card className="bg-slate-900/50 border-slate-700 p-8 h-full hover:border-purple-500/50 transition-colors duration-300">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 p-3 mb-6">
                                    <Target className="w-full h-full text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">My Mission</h3>
                                <p className="text-slate-300 leading-relaxed">
                                    To deliver exceptional design solutions tailored to each client's unique needs. Through creative collaboration, attention to detail, and a commitment to excellence, I help businesses establish powerful visual identities and compelling digital experiences that drive growth and success.
                                </p>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="px-6 py-16 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Core Values
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { icon: Heart, title: "Passion", desc: "Every project is crafted with love and dedication to excellence." },
                            { icon: Sparkles, title: "Innovation", desc: "Constantly exploring new trends and technologies to deliver fresh solutions." },
                            { icon: Users, title: "Collaboration", desc: "Your vision combined with my expertise creates magic." },
                        ].map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Card className="bg-slate-900/30 border-slate-700/50 p-6 text-center hover:bg-slate-900/50 transition-all duration-300">
                                    <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                                        <value.icon className="w-6 h-6 text-purple-400" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-2">{value.title}</h3>
                                    <p className="text-slate-400">{value.desc}</p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="px-6 py-16 bg-slate-900/30 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-3 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                className="text-center"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <stat.icon className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                                <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                                    {stat.value}
                                </div>
                                <div className="text-slate-400 text-sm">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="relative z-10">
                <Footer settings={settings} />
            </div>
        </div>
    );
}