import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/landing/Footer';
import AuroraBackground from '@/components/landing/AuroraBackground';

const serviceOptions = [
    { value: 'web_design', label: 'Web Design' },
    { value: 'graphic_design', label: 'Graphic Design' },
    { value: 'branding', label: 'Branding' },
    { value: 'ui_ux', label: 'UI/UX Design' },
    { value: 'other', label: 'Other' },
];

const budgetOptions = [
    { value: 'under_500', label: 'Under $500' },
    { value: '500_1000', label: '$500 - $1,000' },
    { value: '1000_2500', label: '$1,000 - $2,500' },
    { value: '2500_5000', label: '$2,500 - $5,000' },
    { value: 'above_5000', label: 'Above $5,000' },
];

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service_type: '',
        budget_range: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const { data: settings } = useQuery({
        queryKey: ['site-settings'],
        queryFn: async () => {
            const list = await base44.entities.SiteSettings.list('-created_date', 1);
            return list[0] || {};
        },
        initialData: {}
    });

    const createEnquiry = useMutation({
        mutationFn: (data) => base44.entities.Enquiry.create(data),
        onSuccess: () => {
            setSubmitted(true);
            toast.success('Your enquiry has been submitted!');
        },
        onError: () => {
            toast.error('Something went wrong. Please try again.');
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            toast.error('Please fill in all required fields');
            return;
        }
        createEnquiry.mutate(formData);
    };

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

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
                            Get In Touch
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                            Let's Start Your
                            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Project Together
                            </span>
                        </h1>
                        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                            Have a project in mind? Let's discuss how we can bring your vision to life.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="px-6 pb-24 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-5 gap-12">
                        {/* Contact Info */}
                        <motion.div
                            className="lg:col-span-2"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                            <p className="text-slate-400 mb-8">
                                Feel free to reach out through any of the following channels. I'm always excited to discuss new projects and creative ideas.
                            </p>

                            <div className="space-y-6">
                                {settings?.contact_email && (
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                                            <Mail className="w-5 h-5 text-purple-400" />
                                        </div>
                                        <div>
                                            <p className="text-white font-medium mb-1">Email</p>
                                            <a href={`mailto:${settings.contact_email}`} className="text-slate-400 hover:text-purple-400 transition-colors">
                                                {settings.contact_email}
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {settings?.contact_phone && (
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                                            <Phone className="w-5 h-5 text-purple-400" />
                                        </div>
                                        <div>
                                            <p className="text-white font-medium mb-1">Phone</p>
                                            <a href={`tel:${settings.contact_phone}`} className="text-slate-400 hover:text-purple-400 transition-colors">
                                                {settings.contact_phone}
                                            </a>
                                        </div>
                                    </div>
                                )}

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-5 h-5 text-purple-400" />
                                    </div>
                                    <div>
                                        <p className="text-white font-medium mb-1">Location</p>
                                        <p className="text-slate-400">Available Worldwide (Remote)</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Form */}
                        <motion.div
                            className="lg:col-span-3"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <Card className="bg-slate-900/50 border-slate-700 p-8">
                                {submitted ? (
                                    <motion.div
                                        className="text-center py-12"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                    >
                                        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                                            <CheckCircle className="w-10 h-10 text-green-500" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-3">Thank You!</h3>
                                        <p className="text-slate-400 mb-6">
                                            Your enquiry has been received. I'll get back to you within 24 hours.
                                        </p>
                                        <Button
                                            onClick={() => {
                                                setSubmitted(false);
                                                setFormData({
                                                    name: '',
                                                    email: '',
                                                    phone: '',
                                                    service_type: '',
                                                    budget_range: '',
                                                    message: ''
                                                });
                                            }}
                                            className="bg-purple-600 hover:bg-purple-700"
                                        >
                                            Send Another Enquiry
                                        </Button>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <Label htmlFor="name" className="text-white">Name *</Label>
                                                <Input
                                                    id="name"
                                                    value={formData.name}
                                                    onChange={(e) => handleChange('name', e.target.value)}
                                                    placeholder="Your name"
                                                    className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="email" className="text-white">Email *</Label>
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => handleChange('email', e.target.value)}
                                                    placeholder="your@email.com"
                                                    className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <Label htmlFor="phone" className="text-white">Phone</Label>
                                                <Input
                                                    id="phone"
                                                    value={formData.phone}
                                                    onChange={(e) => handleChange('phone', e.target.value)}
                                                    placeholder="+1 234 567 890"
                                                    className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-white">Service Needed</Label>
                                                <Select value={formData.service_type} onValueChange={(v) => handleChange('service_type', v)}>
                                                    <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                                                        <SelectValue placeholder="Select a service" />
                                                    </SelectTrigger>
                                                    <SelectContent className="bg-slate-800 border-slate-700">
                                                        {serviceOptions.map(opt => (
                                                            <SelectItem key={opt.value} value={opt.value} className="text-white hover:bg-slate-700">
                                                                {opt.label}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="text-white">Budget Range</Label>
                                            <Select value={formData.budget_range} onValueChange={(v) => handleChange('budget_range', v)}>
                                                <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                                                    <SelectValue placeholder="Select your budget" />
                                                </SelectTrigger>
                                                <SelectContent className="bg-slate-800 border-slate-700">
                                                    {budgetOptions.map(opt => (
                                                        <SelectItem key={opt.value} value={opt.value} className="text-white hover:bg-slate-700">
                                                            {opt.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="message" className="text-white">Project Details *</Label>
                                            <Textarea
                                                id="message"
                                                value={formData.message}
                                                onChange={(e) => handleChange('message', e.target.value)}
                                                placeholder="Tell me about your project..."
                                                rows={5}
                                                className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500 resize-none"
                                            />
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={createEnquiry.isPending}
                                            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 text-lg rounded-xl"
                                        >
                                            {createEnquiry.isPending ? (
                                                <>
                                                    <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Send Enquiry
                                                    <Send className="ml-2 w-5 h-5" />
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                )}
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            <div className="relative z-10">
                <Footer settings={settings} />
            </div>
        </div>
    );
}