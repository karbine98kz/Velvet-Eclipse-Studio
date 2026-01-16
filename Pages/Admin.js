import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { 
    LayoutDashboard, 
    FolderOpen, 
    MessageSquare, 
    Star, 
    Settings, 
    Menu,
    X,
    LogOut,
    TrendingUp,
    Users,
    Eye,
    Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function Admin() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        if (password === 'VelvetStudio@2008') {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Incorrect password');
        }
    };

    const { data: user, isLoading: userLoading } = useQuery({
        queryKey: ['current-user'],
        queryFn: () => base44.auth.me()
    });

    const { data: enquiries } = useQuery({
        queryKey: ['enquiries'],
        queryFn: () => base44.entities.Enquiry.list('-created_date'),
        initialData: []
    });

    const { data: projects } = useQuery({
        queryKey: ['projects'],
        queryFn: () => base44.entities.Project.list('-created_date'),
        initialData: []
    });

    const { data: testimonials } = useQuery({
        queryKey: ['testimonials'],
        queryFn: () => base44.entities.Testimonial.list('-created_date'),
        initialData: []
    });

    const newEnquiries = enquiries?.filter(e => e.status === 'new')?.length || 0;

    const stats = [
        { 
            title: 'Total Enquiries', 
            value: enquiries?.length || 0, 
            icon: MessageSquare, 
            color: 'from-blue-500 to-cyan-500',
            change: `${newEnquiries} new`
        },
        { 
            title: 'Projects', 
            value: projects?.length || 0, 
            icon: FolderOpen, 
            color: 'from-purple-500 to-pink-500',
            change: `${projects?.filter(p => p.featured)?.length || 0} featured`
        },
        { 
            title: 'Testimonials', 
            value: testimonials?.length || 0, 
            icon: Star, 
            color: 'from-orange-500 to-red-500',
            change: `${testimonials?.filter(t => t.featured)?.length || 0} featured`
        },
    ];

    const recentEnquiries = enquiries?.slice(0, 5) || [];

    const handleLogout = () => {
        base44.auth.logout();
    };

    if (userLoading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="animate-spin w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full" />
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
                <Card className="w-full max-w-md bg-slate-900 border-slate-800">
                    <CardHeader className="text-center">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
                            <Lock className="w-8 h-8 text-white" />
                        </div>
                        <CardTitle className="text-white text-2xl">Admin Access</CardTitle>
                        <p className="text-slate-400 text-sm mt-2">Enter password to continue</p>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handlePasswordSubmit} className="space-y-4">
                            <Input
                                type="password"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="bg-slate-800 border-slate-700 text-white"
                            />
                            {error && <p className="text-red-400 text-sm">{error}</p>}
                            <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                                Access Admin Panel
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 flex">
            {/* Sidebar */}
            <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 transform transition-transform duration-300 ${
                sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-20'
            }`}>
                <div className="p-6 border-b border-slate-800">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                            <span className="text-white font-bold">V</span>
                        </div>
                        {sidebarOpen && (
                            <span className="text-white font-semibold">Admin Panel</span>
                        )}
                    </div>
                </div>

                <nav className="p-4 space-y-2">
                    {[
                        { icon: LayoutDashboard, label: 'Dashboard', page: 'Admin', active: true },
                        { icon: MessageSquare, label: 'Enquiries', page: 'AdminEnquiries' },
                        { icon: FolderOpen, label: 'Projects', page: 'AdminProjects' },
                        { icon: Star, label: 'Testimonials', page: 'AdminTestimonials' },
                        { icon: Settings, label: 'Settings', page: 'AdminSettings' },
                    ].map((item) => (
                        <Link
                            key={item.label}
                            to={createPageUrl(item.page)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                                item.active 
                                    ? 'bg-purple-600 text-white' 
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            <item.icon className="w-5 h-5 flex-shrink-0" />
                            {sidebarOpen && <span>{item.label}</span>}
                        </Link>
                    ))}
                </nav>

                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800">
                    <Button
                        variant="ghost"
                        onClick={handleLogout}
                        className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800"
                    >
                        <LogOut className="w-5 h-5 mr-3" />
                        {sidebarOpen && 'Logout'}
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-h-screen">
                {/* Header */}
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
                            <div>
                                <h1 className="text-xl font-bold text-white">Dashboard</h1>
                                <p className="text-sm text-slate-400">Welcome back, {user?.full_name || 'Admin'}</p>
                            </div>
                        </div>
                        <Link to={createPageUrl("Home")}>
                            <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                                <Eye className="w-4 h-4 mr-2" />
                                View Site
                            </Button>
                        </Link>
                    </div>
                </header>

                <div className="p-6">
                    {/* Stats Grid */}
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
                                    <CardContent className="p-6">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <p className="text-slate-400 text-sm mb-1">{stat.title}</p>
                                                <p className="text-3xl font-bold text-white">{stat.value}</p>
                                                <p className="text-sm text-purple-400 mt-2">{stat.change}</p>
                                            </div>
                                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} p-3`}>
                                                <stat.icon className="w-full h-full text-white" />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {/* Recent Enquiries */}
                    <Card className="bg-slate-900/50 border-slate-800">
                        <CardHeader className="border-b border-slate-800">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-white">Recent Enquiries</CardTitle>
                                <Link to={createPageUrl("AdminEnquiries")}>
                                    <Button variant="ghost" className="text-purple-400 hover:text-purple-300">
                                        View All
                                    </Button>
                                </Link>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            {recentEnquiries.length > 0 ? (
                                <div className="divide-y divide-slate-800">
                                    {recentEnquiries.map((enquiry) => (
                                        <div key={enquiry.id} className="p-4 hover:bg-slate-800/50 transition-colors">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <p className="text-white font-medium">{enquiry.name}</p>
                                                    <p className="text-slate-400 text-sm">{enquiry.email}</p>
                                                    <p className="text-slate-500 text-sm mt-1 line-clamp-1">
                                                        {enquiry.message}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                        enquiry.status === 'new' 
                                                            ? 'bg-green-500/20 text-green-400' 
                                                            : enquiry.status === 'contacted'
                                                            ? 'bg-blue-500/20 text-blue-400'
                                                            : 'bg-slate-500/20 text-slate-400'
                                                    }`}>
                                                        {enquiry.status}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 text-center text-slate-400">
                                    No enquiries yet
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}