import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const categoryLabels = {
    web_design: "Web Design",
    graphic_design: "Graphic Design",
    branding: "Branding",
    ui_ux: "UI/UX"
};

export default function ProjectsShowcase({ projects }) {
    const [filter, setFilter] = useState('all');
    
    const filteredProjects = filter === 'all' 
        ? projects?.slice(0, 6) 
        : projects?.filter(p => p.category === filter).slice(0, 6);

    return (
        <section className="py-24 bg-slate-900 relative">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
                        Our Portfolio
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Featured Projects
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        A showcase of our finest work that speaks for itself
                    </p>
                </motion.div>

                {/* Filter buttons */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {['all', 'web_design', 'graphic_design', 'branding', 'ui_ux'].map((cat) => (
                        <Button
                            key={cat}
                            variant={filter === cat ? "default" : "outline"}
                            onClick={() => setFilter(cat)}
                            className={`rounded-full transition-all duration-300 ${
                                filter === cat 
                                    ? 'bg-purple-600 hover:bg-purple-700 text-white' 
                                    : 'border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            {cat === 'all' ? 'All' : categoryLabels[cat]}
                        </Button>
                    ))}
                </div>

                {/* Projects grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects?.map((project, index) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="group relative rounded-2xl overflow-hidden bg-slate-800/50 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-500"
                            >
                                <div className="aspect-[4/3] overflow-hidden">
                                    <img
                                        src={project.image_url || `https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=450&fit=crop`}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                                </div>
                                
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <Badge className="bg-purple-600/80 text-white mb-3">
                                        {categoryLabels[project.category]}
                                    </Badge>
                                    <h3 className="text-xl font-semibold text-white mb-1">
                                        {project.title}
                                    </h3>
                                    {project.client_name && (
                                        <p className="text-slate-400 text-sm mb-4">
                                            {project.client_name}
                                        </p>
                                    )}
                                    
                                    <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                                        {project.project_url && (
                                            <a
                                                href={project.project_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                                            >
                                                <ExternalLink className="w-5 h-5 text-white" />
                                            </a>
                                        )}
                                        <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                                            <Eye className="w-5 h-5 text-white" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* View all button */}
                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <Link to={createPageUrl("Portfolio")}>
                        <Button
                            size="lg"
                            className="bg-transparent border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white rounded-full px-8 transition-all duration-300"
                        >
                            View All Projects
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}