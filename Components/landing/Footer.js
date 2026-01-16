import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Linkedin, Globe, Dribbble, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function Footer({ settings }) {
    const socialLinks = [
        { icon: Instagram, url: settings?.social_instagram, label: "Instagram" },
        { icon: Linkedin, url: settings?.social_linkedin, label: "LinkedIn" },
        { icon: Globe, url: settings?.social_behance, label: "Behance" },
        { icon: Dribbble, url: settings?.social_dribbble, label: "Dribbble" },
    ].filter(link => link.url);

    return (
        <footer className="bg-slate-950 border-t border-slate-800">
            <div className="max-w-6xl mx-auto px-6 py-16">
                <div className="grid md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Velvet Eclipse <span className="text-purple-400">Studio</span>
                        </h3>
                        <p className="text-slate-400 mb-6 max-w-md">
                            Crafting exceptional digital experiences through innovative web design and stunning graphics that elevate brands to new heights.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-3">
                            {[
                                { name: 'Home', page: 'Home' },
                                { name: 'Portfolio', page: 'Portfolio' },
                                { name: 'Testimonials', page: 'Testimonials' },
                                { name: 'About Us', page: 'About' },
                                { name: 'Contact', page: 'Contact' },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={createPageUrl(link.page)}
                                        className="text-slate-400 hover:text-purple-400 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact</h4>
                        <ul className="space-y-3">
                            {settings?.contact_email && (
                                <li className="flex items-start gap-3 text-slate-400">
                                    <Mail className="w-4 h-4 text-purple-400 flex-shrink-0 mt-1" />
                                    <a href={`mailto:${settings.contact_email}`} className="hover:text-purple-400 transition-colors break-all text-sm">
                                        {settings.contact_email}
                                    </a>
                                </li>
                            )}
                            {settings?.contact_phone && (
                                <li className="flex items-center gap-3 text-slate-400">
                                    <Phone className="w-4 h-4 text-purple-400" />
                                    <a href={`tel:${settings.contact_phone}`} className="hover:text-purple-400 transition-colors">
                                        {settings.contact_phone}
                                    </a>
                                </li>
                            )}
                            <li className="flex items-center gap-3 text-slate-400">
                                <Instagram className="w-4 h-4 text-purple-400 flex-shrink-0" />
                                <a href="https://instagram.com/velvet_eclipse_studio" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
                                    velvet_eclipse_studio
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-slate-800 mt-12 pt-8 text-center">
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} Velvet Eclipse Studio. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}