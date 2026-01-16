import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { 
    Menu, Save, User, Globe, Mail, Phone, 
    Instagram, Linkedin, ImageIcon, X, Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import AdminSidebar from '@/components/admin/AdminSidebar';

export default function AdminSettings() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [uploading, setUploading] = useState(false);
    const queryClient = useQueryClient();

    const { data: settingsList, isLoading } = useQuery({
        queryKey: ['site-settings-full'],
        queryFn: () => base44.entities.SiteSettings.list('-created_date', 1),
        initialData: []
    });

    const settings = settingsList?.[0] || {};

    const [formData, setFormData] = useState({
        about_title: '',
        about_description: '',
        vision_statement: '',
        profile_photo: '',
        hero_tagline: '',
        hero_subtitle: '',
        contact_email: '',
        contact_phone: '',
        social_instagram: '',
        social_linkedin: '',
        social_behance: '',
        social_dribbble: ''
    });

    useEffect(() => {
        if (settings?.id) {
            setFormData({
                about_title: settings.about_title || '',
                about_description: settings.about_description || '',
                vision_statement: settings.vision_statement || '',
                profile_photo: settings.profile_photo || '',
                hero_tagline: settings.hero_tagline || '',
                hero_subtitle: settings.hero_subtitle || '',
                contact_email: settings.contact_email || '',
                contact_phone: settings.contact_phone || '',
                social_instagram: settings.social_instagram || '',
                social_linkedin: settings.social_linkedin || '',
                social_behance: settings.social_behance || '',
                social_dribbble: settings.social_dribbble || ''
            });
        }
    }, [settings]);

    const saveSettings = useMutation({
        mutationFn: async (data) => {
            if (settings?.id) {
                return base44.entities.SiteSettings.update(settings.id, data);
            } else {
                return base44.entities.SiteSettings.create(data);
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['site-settings-full'] });
            queryClient.invalidateQueries({ queryKey: ['site-settings'] });
            toast.success('Settings saved successfully');
        },
        onError: () => {
            toast.error('Failed to save settings');
        }
    });

    const handleSave = () => {
        saveSettings.mutate(formData);
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        
        setUploading(true);
        const { file_url } = await base44.integrations.Core.UploadFile({ file });
        setFormData(prev => ({ ...prev, profile_photo: file_url }));
        setUploading(false);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
            </div>
        );
    }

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
                            <h1 className="text-xl font-bold text-white">Site Settings</h1>
                        </div>
                        <Button 
                            onClick={handleSave} 
                            className="bg-purple-600 hover:bg-purple-700"
                            disabled={saveSettings.isPending}
                        >
                            {saveSettings.isPending ? (
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            ) : (
                                <Save className="w-4 h-4 mr-2" />
                            )}
                            Save Changes
                        </Button>
                    </div>
                </header>

                <div className="p-6 max-w-4xl">
                    <Tabs defaultValue="general" className="space-y-6">
                        <TabsList className="bg-slate-900 border border-slate-800">
                            <TabsTrigger value="general" className="data-[state=active]:bg-purple-600">
                                General
                            </TabsTrigger>
                            <TabsTrigger value="about" className="data-[state=active]:bg-purple-600">
                                About Page
                            </TabsTrigger>
                            <TabsTrigger value="contact" className="data-[state=active]:bg-purple-600">
                                Contact
                            </TabsTrigger>
                            <TabsTrigger value="social" className="data-[state=active]:bg-purple-600">
                                Social Media
                            </TabsTrigger>
                        </TabsList>

                        {/* General Settings */}
                        <TabsContent value="general">
                            <Card className="bg-slate-900/50 border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white">Homepage Settings</CardTitle>
                                    <CardDescription className="text-slate-400">
                                        Customize your homepage hero section
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-2">
                                        <Label className="text-white">Hero Tagline</Label>
                                        <Input
                                            value={formData.hero_tagline}
                                            onChange={(e) => setFormData(p => ({ ...p, hero_tagline: e.target.value }))}
                                            placeholder="Where Vision Meets Design Excellence"
                                            className="bg-slate-800 border-slate-700 text-white"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-white">Hero Subtitle</Label>
                                        <Input
                                            value={formData.hero_subtitle}
                                            onChange={(e) => setFormData(p => ({ ...p, hero_subtitle: e.target.value }))}
                                            placeholder="Crafting stunning web experiences..."
                                            className="bg-slate-800 border-slate-700 text-white"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* About Page Settings */}
                        <TabsContent value="about">
                            <Card className="bg-slate-900/50 border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white">About Page Content</CardTitle>
                                    <CardDescription className="text-slate-400">
                                        Update your personal information and vision
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-2">
                                        <Label className="text-white">Profile Photo</Label>
                                        <div className="flex gap-4 items-center">
                                            {formData.profile_photo ? (
                                                <div className="w-24 h-24 rounded-xl overflow-hidden relative">
                                                    <img 
                                                        src={formData.profile_photo} 
                                                        alt="Profile" 
                                                        className="w-full h-full object-cover" 
                                                    />
                                                    <button
                                                        onClick={() => setFormData(p => ({ ...p, profile_photo: '' }))}
                                                        className="absolute top-1 right-1 p-1 bg-black/50 rounded-full"
                                                    >
                                                        <X className="w-3 h-3 text-white" />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="w-24 h-24 rounded-xl bg-slate-800 flex items-center justify-center">
                                                    <User className="w-10 h-10 text-slate-600" />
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
                                        <Label className="text-white">About Title</Label>
                                        <Input
                                            value={formData.about_title}
                                            onChange={(e) => setFormData(p => ({ ...p, about_title: e.target.value }))}
                                            placeholder="Hello, I'm the Creative Mind Behind..."
                                            className="bg-slate-800 border-slate-700 text-white"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-white">About Description</Label>
                                        <Textarea
                                            value={formData.about_description}
                                            onChange={(e) => setFormData(p => ({ ...p, about_description: e.target.value }))}
                                            placeholder="Tell your story..."
                                            className="bg-slate-800 border-slate-700 text-white"
                                            rows={4}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-white">Vision Statement</Label>
                                        <Textarea
                                            value={formData.vision_statement}
                                            onChange={(e) => setFormData(p => ({ ...p, vision_statement: e.target.value }))}
                                            placeholder="Share your vision..."
                                            className="bg-slate-800 border-slate-700 text-white"
                                            rows={4}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* Contact Settings */}
                        <TabsContent value="contact">
                            <Card className="bg-slate-900/50 border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white">Contact Information</CardTitle>
                                    <CardDescription className="text-slate-400">
                                        Your contact details displayed on the site
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-2">
                                        <Label className="text-white flex items-center gap-2">
                                            <Mail className="w-4 h-4" /> Email Address
                                        </Label>
                                        <Input
                                            type="email"
                                            value={formData.contact_email}
                                            onChange={(e) => setFormData(p => ({ ...p, contact_email: e.target.value }))}
                                            placeholder="your@email.com"
                                            className="bg-slate-800 border-slate-700 text-white"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-white flex items-center gap-2">
                                            <Phone className="w-4 h-4" /> Phone Number
                                        </Label>
                                        <Input
                                            value={formData.contact_phone}
                                            onChange={(e) => setFormData(p => ({ ...p, contact_phone: e.target.value }))}
                                            placeholder="+1 234 567 890"
                                            className="bg-slate-800 border-slate-700 text-white"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* Social Media Settings */}
                        <TabsContent value="social">
                            <Card className="bg-slate-900/50 border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white">Social Media Links</CardTitle>
                                    <CardDescription className="text-slate-400">
                                        Connect your social media profiles
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-2">
                                        <Label className="text-white flex items-center gap-2">
                                            <Instagram className="w-4 h-4" /> Instagram
                                        </Label>
                                        <Input
                                            value={formData.social_instagram}
                                            onChange={(e) => setFormData(p => ({ ...p, social_instagram: e.target.value }))}
                                            placeholder="https://instagram.com/username"
                                            className="bg-slate-800 border-slate-700 text-white"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-white flex items-center gap-2">
                                            <Linkedin className="w-4 h-4" /> LinkedIn
                                        </Label>
                                        <Input
                                            value={formData.social_linkedin}
                                            onChange={(e) => setFormData(p => ({ ...p, social_linkedin: e.target.value }))}
                                            placeholder="https://linkedin.com/in/username"
                                            className="bg-slate-800 border-slate-700 text-white"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-white flex items-center gap-2">
                                            <Globe className="w-4 h-4" /> Behance
                                        </Label>
                                        <Input
                                            value={formData.social_behance}
                                            onChange={(e) => setFormData(p => ({ ...p, social_behance: e.target.value }))}
                                            placeholder="https://behance.net/username"
                                            className="bg-slate-800 border-slate-700 text-white"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-white flex items-center gap-2">
                                            <Globe className="w-4 h-4" /> Dribbble
                                        </Label>
                                        <Input
                                            value={formData.social_dribbble}
                                            onChange={(e) => setFormData(p => ({ ...p, social_dribbble: e.target.value }))}
                                            placeholder="https://dribbble.com/username"
                                            className="bg-slate-800 border-slate-700 text-white"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </main>
        </div>
    );
}