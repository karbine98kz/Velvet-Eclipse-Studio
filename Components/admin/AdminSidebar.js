import React from 'react';
import { 
    LayoutDashboard, 
    FolderOpen, 
    MessageSquare, 
    Star, 
    Settings,
    LogOut,
    Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';

const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', page: 'Admin' },
    { icon: MessageSquare, label: 'Enquiries', page: 'AdminEnquiries' },
    { icon: FolderOpen, label: 'Projects', page: 'AdminProjects' },
    { icon: Star, label: 'Testimonials', page: 'AdminTestimonials' },
    { icon: Settings, label: 'Settings', page: 'AdminSettings' },
];

export default function AdminSidebar({ sidebarOpen }) {
    const location = useLocation();

    const handleLogout = () => {
        base44.auth.logout();
    };

    return (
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
                {navItems.map((item) => {
                    const isActive = location.pathname === createPageUrl(item.page);
                    return (
                        <Link
                            key={item.label}
                            to={createPageUrl(item.page)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                                isActive 
                                    ? 'bg-purple-600 text-white' 
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            <item.icon className="w-5 h-5 flex-shrink-0" />
                            {sidebarOpen && <span>{item.label}</span>}
                        </Link>
                    );
                })}
            </nav>

            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800 space-y-2">
                <Link to={createPageUrl("Home")}>
                    <Button
                        variant="ghost"
                        className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800"
                    >
                        <Eye className="w-5 h-5 mr-3" />
                        {sidebarOpen && 'View Site'}
                    </Button>
                </Link>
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
    );
}