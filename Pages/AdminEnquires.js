import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Menu, Search, Filter, Eye, Trash2, Mail, Phone, Calendar, 
    DollarSign, Briefcase, X, ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { format } from 'date-fns';

const statusColors = {
    new: 'bg-green-500/20 text-green-400 border-green-500/30',
    contacted: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    in_discussion: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    converted: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    closed: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
};

const serviceLabels = {
    web_design: 'Web Design',
    graphic_design: 'Graphic Design',
    branding: 'Branding',
    ui_ux: 'UI/UX Design',
    other: 'Other',
};

const budgetLabels = {
    under_500: 'Under $500',
    '500_1000': '$500 - $1,000',
    '1000_2500': '$1,000 - $2,500',
    '2500_5000': '$2,500 - $5,000',
    above_5000: 'Above $5,000',
};

export default function AdminEnquiries() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedEnquiry, setSelectedEnquiry] = useState(null);
    const queryClient = useQueryClient();

    const { data: enquiries, isLoading } = useQuery({
        queryKey: ['enquiries'],
        queryFn: () => base44.entities.Enquiry.list('-created_date'),
        initialData: []
    });

    const updateEnquiry = useMutation({
        mutationFn: ({ id, data }) => base44.entities.Enquiry.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['enquiries'] });
            toast.success('Enquiry updated');
        }
    });

    const deleteEnquiry = useMutation({
        mutationFn: (id) => base44.entities.Enquiry.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['enquiries'] });
            toast.success('Enquiry deleted');
            setSelectedEnquiry(null);
        }
    });

    const filteredEnquiries = enquiries?.filter(e => {
        const matchesSearch = e.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            e.email?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || e.status === statusFilter;
        return matchesSearch && matchesStatus;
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
                            <h1 className="text-xl font-bold text-white">Enquiries</h1>
                        </div>
                    </div>
                </header>

                <div className="p-6">
                    {/* Filters */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                placeholder="Search by name or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 bg-slate-900 border-slate-700 text-white"
                            />
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-40 bg-slate-900 border-slate-700 text-white">
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-800 border-slate-700">
                                <SelectItem value="all" className="text-white">All Status</SelectItem>
                                <SelectItem value="new" className="text-white">New</SelectItem>
                                <SelectItem value="contacted" className="text-white">Contacted</SelectItem>
                                <SelectItem value="in_discussion" className="text-white">In Discussion</SelectItem>
                                <SelectItem value="converted" className="text-white">Converted</SelectItem>
                                <SelectItem value="closed" className="text-white">Closed</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Enquiries List */}
                    <div className="space-y-4">
                        {isLoading ? (
                            <div className="space-y-4">
                                {[...Array(5)].map((_, i) => (
                                    <div key={i} className="h-24 bg-slate-800 rounded-xl animate-pulse" />
                                ))}
                            </div>
                        ) : filteredEnquiries?.length > 0 ? (
                            filteredEnquiries.map((enquiry, index) => (
                                <motion.div
                                    key={enquiry.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <Card 
                                        className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-colors cursor-pointer"
                                        onClick={() => setSelectedEnquiry(enquiry)}
                                    >
                                        <CardContent className="p-4">
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <h3 className="text-white font-semibold">{enquiry.name}</h3>
                                                        <Badge className={`${statusColors[enquiry.status]} border`}>
                                                            {enquiry.status?.replace('_', ' ')}
                                                        </Badge>
                                                    </div>
                                                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                                                        <span className="flex items-center gap-1">
                                                            <Mail className="w-3 h-3" />
                                                            {enquiry.email}
                                                        </span>
                                                        {enquiry.service_type && (
                                                            <span className="flex items-center gap-1">
                                                                <Briefcase className="w-3 h-3" />
                                                                {serviceLabels[enquiry.service_type]}
                                                            </span>
                                                        )}
                                                        {enquiry.budget_range && (
                                                            <span className="flex items-center gap-1">
                                                                <DollarSign className="w-3 h-3" />
                                                                {budgetLabels[enquiry.budget_range]}
                                                            </span>
                                                        )}
                                                        <span className="flex items-center gap-1">
                                                            <Calendar className="w-3 h-3" />
                                                            {format(new Date(enquiry.created_date), 'MMM d, yyyy')}
                                                        </span>
                                                    </div>
                                                    <p className="text-slate-500 text-sm mt-2 line-clamp-2">
                                                        {enquiry.message}
                                                    </p>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="text-slate-400 hover:text-white"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))
                        ) : (
                            <div className="text-center py-12 text-slate-400">
                                No enquiries found
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Enquiry Detail Modal */}
            <Dialog open={!!selectedEnquiry} onOpenChange={() => setSelectedEnquiry(null)}>
                <DialogContent className="max-w-2xl bg-slate-900 border-slate-700">
                    {selectedEnquiry && (
                        <>
                            <DialogHeader>
                                <DialogTitle className="text-white text-xl">
                                    Enquiry from {selectedEnquiry.name}
                                </DialogTitle>
                            </DialogHeader>

                            <div className="space-y-6">
                                {/* Contact Info */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-slate-400 text-sm">Email</Label>
                                        <p className="text-white">{selectedEnquiry.email}</p>
                                    </div>
                                    {selectedEnquiry.phone && (
                                        <div>
                                            <Label className="text-slate-400 text-sm">Phone</Label>
                                            <p className="text-white">{selectedEnquiry.phone}</p>
                                        </div>
                                    )}
                                    {selectedEnquiry.service_type && (
                                        <div>
                                            <Label className="text-slate-400 text-sm">Service</Label>
                                            <p className="text-white">{serviceLabels[selectedEnquiry.service_type]}</p>
                                        </div>
                                    )}
                                    {selectedEnquiry.budget_range && (
                                        <div>
                                            <Label className="text-slate-400 text-sm">Budget</Label>
                                            <p className="text-white">{budgetLabels[selectedEnquiry.budget_range]}</p>
                                        </div>
                                    )}
                                </div>

                                {/* Message */}
                                <div>
                                    <Label className="text-slate-400 text-sm">Message</Label>
                                    <p className="text-white mt-1 p-4 bg-slate-800 rounded-lg">
                                        {selectedEnquiry.message}
                                    </p>
                                </div>

                                {/* Status Update */}
                                <div>
                                    <Label className="text-slate-400 text-sm mb-2 block">Status</Label>
                                    <Select 
                                        value={selectedEnquiry.status} 
                                        onValueChange={(v) => {
                                            updateEnquiry.mutate({ id: selectedEnquiry.id, data: { status: v } });
                                            setSelectedEnquiry({ ...selectedEnquiry, status: v });
                                        }}
                                    >
                                        <SelectTrigger className="w-full bg-slate-800 border-slate-700 text-white">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-800 border-slate-700">
                                            <SelectItem value="new" className="text-white">New</SelectItem>
                                            <SelectItem value="contacted" className="text-white">Contacted</SelectItem>
                                            <SelectItem value="in_discussion" className="text-white">In Discussion</SelectItem>
                                            <SelectItem value="converted" className="text-white">Converted</SelectItem>
                                            <SelectItem value="closed" className="text-white">Closed</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Notes */}
                                <div>
                                    <Label className="text-slate-400 text-sm mb-2 block">Admin Notes</Label>
                                    <Textarea
                                        value={selectedEnquiry.notes || ''}
                                        onChange={(e) => setSelectedEnquiry({ ...selectedEnquiry, notes: e.target.value })}
                                        onBlur={() => updateEnquiry.mutate({ id: selectedEnquiry.id, data: { notes: selectedEnquiry.notes } })}
                                        placeholder="Add notes about this enquiry..."
                                        className="bg-slate-800 border-slate-700 text-white"
                                        rows={3}
                                    />
                                </div>

                                {/* Actions */}
                                <div className="flex justify-between pt-4 border-t border-slate-800">
                                    <Button
                                        variant="destructive"
                                        onClick={() => deleteEnquiry.mutate(selectedEnquiry.id)}
                                    >
                                        <Trash2 className="w-4 h-4 mr-2" />
                                        Delete
                                    </Button>
                                    <a href={`mailto:${selectedEnquiry.email}`}>
                                        <Button className="bg-purple-600 hover:bg-purple-700">
                                            <Mail className="w-4 h-4 mr-2" />
                                            Send Email
                                        </Button>
                                    </a>
                                </div>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}