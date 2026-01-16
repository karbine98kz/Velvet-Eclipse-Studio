import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Menu, Plus, Search, Edit, Trash2, Star, ExternalLink, 
    ImageIcon, X, GripVertical
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import AdminSidebar from '@/components/admin/AdminSidebar';

const categoryLabels = {
    web_design: 'Web Design',
    graphic_design: 'Graphic Design',
    branding: 'Branding',
    ui_ux: 'UI/UX Design',
};

const emptyProject = {
    title: '',
    description: '',
    category: 'web_design',
    client_name: '',
    image_url: '',
    project_url: '',
    featured: false,
    order: 0
};

export default function AdminProjects() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [formData, setFormData] = useState(emptyProject);
    const [uploading, setUploading] = useState(false);
    const queryClient = useQueryClient();

    const { data: projects, isLoading } = useQuery({
        queryKey: ['projects'],
        queryFn: () => base44.entities.Project.list('-order'),
        initialData: []
    });

    const createProject = useMutation({
        mutationFn: (data) => base44.entities.Project.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects'] });
            toast.success('Project created');
            closeDialog();
        }
    });

    const updateProject = useMutation({
        mutationFn: ({ id, data }) => base44.entities.Project.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects'] });
            toast.success('Project updated');
            closeDialog();
        }
    });

    const deleteProject = useMutation({
        mutationFn: (id) => base44.entities.Project.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects'] });
            toast.success('Project deleted');
        }
    });

    const openCreateDialog = () => {
        setEditingProject(null);
        setFormData({ ...emptyProject, order: projects?.length || 0 });
        setDialogOpen(true);
    };

    const openEditDialog = (project) => {
        setEditingProject(project);
        setFormData(project);
        setDialogOpen(true);
    };

    const closeDialog = () => {
        setDialogOpen(false);
        setEditingProject(null);
        setFormData(emptyProject);
    };

    const handleSubmit = () => {
        if (!formData.title) {
            toast.error('Please enter a title');
            return;
        }
        if (editingProject) {
            updateProject.mutate({ id: editingProject.id, data: formData });
        } else {
            createProject.mutate(formData);
        }
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        
        setUploading(true);
        const { file_url } = await base44.integrations.Core.UploadFile({ file });
        setFormData(prev => ({ ...prev, image_url: file_url }));
        setUploading(false);
    };

    const filteredProjects = projects?.filter(p => {
        const matchesSearch = p.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            p.client_name?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-950 flex">
            <AdminSidebar sidebarOpen={sidebarOpen} />

            <main className="flex-1 min-h-screen">
                <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800 px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="text-slate-400 hover:text-white"
                            >
                                <Menu className="w-5 h-5" />
                            </Button>
                            <h1 className="text-xl font-bold text-white">Projects</h1>
                        </div>
                        <Button onClick={openCreateDialog} className="bg-purple-600 hover:bg-purple-700">
                            <Plus className="w-4 h-4 mr-2" />
                            Add Project
                        </Button>
                    </div>
                </header>

                <div className="p-6">
                    {/* Filters */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                placeholder="Search projects..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 bg-slate-900 border-slate-700 text-white"
                            />
                        </div>
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                            <SelectTrigger className="w-40 bg-slate-900 border-slate-700 text-white">
                                <SelectValue placeholder="Category" />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-800 border-slate-700">
                                <SelectItem value="all" className="text-white">All Categories</SelectItem>
                                {Object.entries(categoryLabels).map(([value, label]) => (
                                    <SelectItem key={value} value={value} className="text-white">{label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Projects Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {isLoading ? (
                            [...Array(6)].map((_, i) => (
                                <div key={i} className="aspect-[4/3] bg-slate-800 rounded-xl animate-pulse" />
                            ))
                        ) : filteredProjects?.length > 0 ? (
                            <AnimatePresence>
                                {filteredProjects.map((project, index) => (
                                    <motion.div
                                        key={project.id}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <Card className="bg-slate-900/50 border-slate-800 overflow-hidden group">
                                            <div className="aspect-[4/3] relative">
                                                {project.image_url ? (
                                                    <img
                                                        src={project.image_url}
                                                        alt={project.title}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                                                        <ImageIcon className="w-12 h-12 text-slate-600" />
                                                    </div>
                                                )}
                                                {project.featured && (
                                                    <div className="absolute top-3 left-3">
                                                        <Badge className="bg-yellow-500 text-black">
                                                            <Star className="w-3 h-3 mr-1 fill-current" />
                                                            Featured
                                                        </Badge>
                                                    </div>
                                                )}
                                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                                    <Button
                                                        size="icon"
                                                        variant="secondary"
                                                        onClick={() => openEditDialog(project)}
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </Button>
                                                    <Button
                                                        size="icon"
                                                        variant="destructive"
                                                        onClick={() => deleteProject.mutate(project.id)}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                    {project.project_url && (
                                                        <a href={project.project_url} target="_blank" rel="noopener noreferrer">
                                                            <Button size="icon" variant="secondary">
                                                                <ExternalLink className="w-4 h-4" />
                                                            </Button>
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                            <CardContent className="p-4">
                                                <Badge className="bg-purple-600/20 text-purple-400 border-purple-500/30 border mb-2">
                                                    {categoryLabels[project.category]}
                                                </Badge>
                                                <h3 className="text-white font-semibold">{project.title}</h3>
                                                {project.client_name && (
                                                    <p className="text-slate-400 text-sm">{project.client_name}</p>
                                                )}
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        ) : (
                            <div className="col-span-full text-center py-12 text-slate-400">
                                No projects found
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Project Form Dialog */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="max-w-2xl bg-slate-900 border-slate-700">
                    <DialogHeader>
                        <DialogTitle className="text-white">
                            {editingProject ? 'Edit Project' : 'Add New Project'}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-white">Title *</Label>
                                <Input
                                    value={formData.title}
                                    onChange={(e) => setFormData(p => ({ ...p, title: e.target.value }))}
                                    className="bg-slate-800 border-slate-700 text-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-white">Category</Label>
                                <Select value={formData.category} onValueChange={(v) => setFormData(p => ({ ...p, category: v }))}>
                                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-slate-800 border-slate-700">
                                        {Object.entries(categoryLabels).map(([value, label]) => (
                                            <SelectItem key={value} value={value} className="text-white">{label}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-white">Client Name</Label>
                            <Input
                                value={formData.client_name}
                                onChange={(e) => setFormData(p => ({ ...p, client_name: e.target.value }))}
                                className="bg-slate-800 border-slate-700 text-white"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-white">Description</Label>
                            <Textarea
                                value={formData.description}
                                onChange={(e) => setFormData(p => ({ ...p, description: e.target.value }))}
                                className="bg-slate-800 border-slate-700 text-white"
                                rows={3}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-white">Project Image</Label>
                            <div className="flex gap-4">
                                {formData.image_url && (
                                    <div className="w-24 h-24 rounded-lg overflow-hidden relative">
                                        <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" />
                                        <button
                                            onClick={() => setFormData(p => ({ ...p, image_url: '' }))}
                                            className="absolute top-1 right-1 p-1 bg-black/50 rounded-full"
                                        >
                                            <X className="w-3 h-3 text-white" />
                                        </button>
                                    </div>
                                )}
                                <label className="flex-1 border-2 border-dashed border-slate-700 rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 transition-colors">
                                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                    <ImageIcon className="w-8 h-8 text-slate-500 mb-2" />
                                    <span className="text-sm text-slate-400">
                                        {uploading ? 'Uploading...' : 'Click to upload'}
                                    </span>
                                </label>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-white">Project URL</Label>
                            <Input
                                value={formData.project_url}
                                onChange={(e) => setFormData(p => ({ ...p, project_url: e.target.value }))}
                                placeholder="https://..."
                                className="bg-slate-800 border-slate-700 text-white"
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 bg-slate-800 rounded-lg">
                            <div>
                                <p className="text-white font-medium">Featured Project</p>
                                <p className="text-slate-400 text-sm">Show this project on the homepage</p>
                            </div>
                            <Switch
                                checked={formData.featured}
                                onCheckedChange={(v) => setFormData(p => ({ ...p, featured: v }))}
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={closeDialog} className="border-slate-700 text-slate-300">
                            Cancel
                        </Button>
                        <Button 
                            onClick={handleSubmit} 
                            className="bg-purple-600 hover:bg-purple-700"
                            disabled={createProject.isPending || updateProject.isPending}
                        >
                            {editingProject ? 'Update' : 'Create'} Project
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}