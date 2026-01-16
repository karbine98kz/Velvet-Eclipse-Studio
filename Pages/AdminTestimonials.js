import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Menu, Plus, Search, Edit, Trash2, Star, UserCircle, X, Quote
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import AdminSidebar from '@/components/admin/AdminSidebar';

const emptyTestimonial = {
    client_name: '',
    client_company: '',
    client_photo: '',
    testimonial_text: '',
    rating: 5,
    featured: false
};

export default function AdminTestimonials() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingTestimonial, setEditingTestimonial] = useState(null);
    const [formData, setFormData] = useState(emptyTestimonial);
    const [uploading, setUploading] = useState(false);
    const queryClient = useQueryClient();

    const { data: testimonials, isLoading } = useQuery({
        queryKey: ['testimonials'],
        queryFn: () => base44.entities.Testimonial.list('-created_date'),
        initialData: []
    });

    const createTestimonial = useMutation({
        mutationFn: (data) => base44.entities.Testimonial.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['testimonials'] });
            toast.success('Testimonial created');
            closeDialog();
        }
    });

    const updateTestimonial = useMutation({
        mutationFn: ({ id, data }) => base44.entities.Testimonial.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['testimonials'] });
            toast.success('Testimonial updated');
            closeDialog();
        }
    });

    const deleteTestimonial = useMutation({
        mutationFn: (id) => base44.entities.Testimonial.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['testimonials'] });
            toast.success('Testimonial deleted');
        }
    });

    const openCreateDialog = () => {
        setEditingTestimonial(null);
        setFormData(emptyTestimonial);
        setDialogOpen(true);
    };

    const openEditDialog = (testimonial) => {
        setEditingTestimonial(testimonial);
        setFormData(testimonial);
        setDialogOpen(true);
    };

    const closeDialog = () => {
        setDialogOpen(false);
        setEditingTestimonial(null);
        setFormData(emptyTestimonial);
    };

    const handleSubmit = () => {
        if (!formData.client_name || !formData.testimonial_text) {
            toast.error('Please fill in required fields');
            return;
        }
        if (editingTestimonial) {
            updateTestimonial.mutate({ id: editingTestimonial.id, data: formData });
        } else {
            createTestimonial.mutate(formData);
        }
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        
        setUploading(true);
        const { file_url } = await base44.integrations.Core.UploadFile({ file });
        setFormData(prev => ({ ...prev, client_photo: file_url }));
        setUploading(false);
    };

    const filteredTestimonials = testimonials?.filter(t => 
        t.client_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.client_company?.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
                            <h1 className="text-xl font-bold text-white">Testimonials</h1>
                        </div>
                        <Button onClick={openCreateDialog} className="bg-purple-600 hover:bg-purple-700">
                            <Plus className="w-4 h-4 mr-2" />
                            Add Testimonial
                        </Button>
                    </div>
                </header>

                <div className="p-6">
                    {/* Search */}
                    <div className="mb-6">
                        <div className="relative max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                placeholder="Search testimonials..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 bg-slate-900 border-slate-700 text-white"
                            />
                        </div>
                    </div>

                    {/* Testimonials Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {isLoading ? (
                            [...Array(6)].map((_, i) => (
                                <div key={i} className="h-48 bg-slate-800 rounded-xl animate-pulse" />
                            ))
                        ) : filteredTestimonials?.length > 0 ? (
                            <AnimatePresence>
                                {filteredTestimonials.map((testimonial, index) => (
                                    <motion.div
                                        key={testimonial.id}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <Card className="bg-slate-900/50 border-slate-800 h-full group hover:border-slate-700 transition-colors">
                                            <CardContent className="p-6">
                                                <div className="flex items-start justify-between mb-4">
                                                    <div className="flex items-center gap-3">
                                                        {testimonial.client_photo ? (
                                                            <img
                                                                src={testimonial.client_photo}
                                                                alt={testimonial.client_name}
                                                                className="w-12 h-12 rounded-full object-cover"
                                                            />
                                                        ) : (
                                                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                                                                <span className="text-white font-bold text-lg">
                                                                    {testimonial.client_name?.[0]}
                                                                </span>
                                                            </div>
                                                        )}
                                                        <div>
                                                            <p className="text-white font-semibold">{testimonial.client_name}</p>
                                                            {testimonial.client_company && (
                                                                <p className="text-slate-400 text-sm">{testimonial.client_company}</p>
                                                            )}
                                                        </div>
                                                    </div>
                                                    {testimonial.featured && (
                                                        <Badge className="bg-yellow-500 text-black">
                                                            <Star className="w-3 h-3 mr-1 fill-current" />
                                                            Featured
                                                        </Badge>
                                                    )}
                                                </div>

                                                {/* Stars */}
                                                <div className="flex gap-1 mb-3">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star
                                                            key={i}
                                                            className={`w-4 h-4 ${
                                                                i < testimonial.rating
                                                                    ? 'text-yellow-400 fill-yellow-400'
                                                                    : 'text-slate-600'
                                                            }`}
                                                        />
                                                    ))}
                                                </div>

                                                <p className="text-slate-300 text-sm line-clamp-3 mb-4">
                                                    "{testimonial.testimonial_text}"
                                                </p>

                                                {/* Actions */}
                                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Button
                                                        size="sm"
                                                        variant="secondary"
                                                        onClick={() => openEditDialog(testimonial)}
                                                    >
                                                        <Edit className="w-3 h-3 mr-1" />
                                                        Edit
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="destructive"
                                                        onClick={() => deleteTestimonial.mutate(testimonial.id)}
                                                    >
                                                        <Trash2 className="w-3 h-3 mr-1" />
                                                        Delete
                                                    </Button>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        ) : (
                            <div className="col-span-full text-center py-12 text-slate-400">
                                <Quote className="w-12 h-12 mx-auto mb-4 text-slate-600" />
                                <p>No testimonials yet</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Testimonial Form Dialog */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="max-w-lg bg-slate-900 border-slate-700">
                    <DialogHeader>
                        <DialogTitle className="text-white">
                            {editingTestimonial ? 'Edit Testimonial' : 'Add New Testimonial'}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-white">Client Name *</Label>
                                <Input
                                    value={formData.client_name}
                                    onChange={(e) => setFormData(p => ({ ...p, client_name: e.target.value }))}
                                    className="bg-slate-800 border-slate-700 text-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-white">Company</Label>
                                <Input
                                    value={formData.client_company}
                                    onChange={(e) => setFormData(p => ({ ...p, client_company: e.target.value }))}
                                    className="bg-slate-800 border-slate-700 text-white"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-white">Client Photo</Label>
                            <div className="flex gap-4 items-center">
                                {formData.client_photo ? (
                                    <div className="w-16 h-16 rounded-full overflow-hidden relative">
                                        <img src={formData.client_photo} alt="Preview" className="w-full h-full object-cover" />
                                        <button
                                            onClick={() => setFormData(p => ({ ...p, client_photo: '' }))}
                                            className="absolute top-0 right-0 p-1 bg-black/50 rounded-full"
                                        >
                                            <X className="w-3 h-3 text-white" />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center">
                                        <UserCircle className="w-8 h-8 text-slate-600" />
                                    </div>
                                )}
                                <label className="cursor-pointer">
                                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                    <Button variant="outline" className="border-slate-700 text-slate-300" asChild>
                                        <span>{uploading ? 'Uploading...' : 'Upload Photo'}</span>
                                    </Button>
                                </label>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-white">Testimonial *</Label>
                            <Textarea
                                value={formData.testimonial_text}
                                onChange={(e) => setFormData(p => ({ ...p, testimonial_text: e.target.value }))}
                                className="bg-slate-800 border-slate-700 text-white"
                                rows={4}
                                placeholder="What did the client say about your work?"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-white">Rating</Label>
                            <div className="flex gap-2">
                                {[1, 2, 3, 4, 5].map((num) => (
                                    <button
                                        key={num}
                                        onClick={() => setFormData(p => ({ ...p, rating: num }))}
                                        className="focus:outline-none"
                                    >
                                        <Star
                                            className={`w-6 h-6 transition-colors ${
                                                num <= formData.rating
                                                    ? 'text-yellow-400 fill-yellow-400'
                                                    : 'text-slate-600 hover:text-yellow-400/50'
                                            }`}
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-slate-800 rounded-lg">
                            <div>
                                <p className="text-white font-medium">Featured</p>
                                <p className="text-slate-400 text-sm">Show on homepage carousel</p>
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
                            disabled={createTestimonial.isPending || updateTestimonial.isPending}
                        >
                            {editingTestimonial ? 'Update' : 'Create'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}