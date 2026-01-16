import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/landing/Footer';
import AuroraBackground from '@/components/landing/AuroraBackground';

const categoryLabels = {
    web_design: "Web Design",
    graphic_design: "Graphic Design",
    branding: "Branding",
    ui_ux: "UI/UX"
};

export default function Portfolio() {
    const [filter, setFilter] = useState('all');
    const [selectedProject, setSelectedProject] = useState(null);

    const { data: projects, isLoading } = useQuery({
        queryKey: ['all-projects'],
        queryFn: () => base44.entities.Project.list('-order'),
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

    const filteredProjects = filter === 'all' 
        ? projects 
        : projects?.filter(p => p.category === filter);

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
                            Our Work
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                            Portfolio
                        </h1>
                        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                            Explore our collection of creative work spanning web design, graphic design, branding, and UI/UX projects.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Filter */}
            <section className="px-6 pb-12 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-wrap justify-center gap-3">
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
                                {cat === 'all' ? 'All Projects' : categoryLabels[cat]}
                            </Button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="px-6 pb-24 relative z-10">
                <div className="max-w-6xl mx-auto">
                    {isLoading ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="aspect-[4/3] bg-slate-800 rounded-2xl animate-pulse" />
                            ))}
                        </div>
                    ) : filteredProjects?.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <AnimatePresence mode="popLayout">
                                {filteredProjects.map((project, index) => (
                                    <motion.div
                                        key={project.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.4, delay: index * 0.05 }}
                                        className="group relative rounded-2xl overflow-hidden bg-slate-800/50 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-500 cursor-pointer"
                                        onClick={() => setSelectedProject(project)}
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
                                                <p className="text-slate-400 text-sm">
                                                    {project.client_name}
                                                </p>
                                            )}
                                        </div>

                                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                            <div className="p-2 rounded-full bg-white/10 backdrop-blur-sm">
                                                <Eye className="w-5 h-5 text-white" />
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-slate-400 text-lg">No projects found in this category.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Project Detail Modal */}
            <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
                <DialogContent className="max-w-4xl bg-slate-900 border-slate-700 p-0 overflow-hidden">
                    {selectedProject && (
                        <div>
                            <div className="aspect-video overflow-hidden">
                                <img
                                    src={selectedProject.image_url || `https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop`}
                                    alt={selectedProject.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="p-6">
                                <Badge className="bg-purple-600/80 text-white mb-3">
                                    {categoryLabels[selectedProject.category]}
                                </Badge>
                                <h2 className="text-2xl font-bold text-white mb-2">
                                    {selectedProject.title}
                                </h2>
                                {selectedProject.client_name && (
                                    <p className="text-purple-400 mb-4">
                                        Client: {selectedProject.client_name}
                                    </p>
                                )}
                                {selectedProject.description && (
                                    <p className="text-slate-300 mb-6">
                                        {selectedProject.description}
                                    </p>
                                )}
                                {selectedProject.project_url && (
                                    <a
                                        href={selectedProject.project_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                                            View Live Project
                                            <ExternalLink className="ml-2 w-4 h-4" />
                                        </Button>
                                    </a>
                                )}
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            <div className="relative z-10">
                <Footer settings={settings} />
            </div>
        </div>
    );
}