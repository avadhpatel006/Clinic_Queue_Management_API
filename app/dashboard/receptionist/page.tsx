'use client';

import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { 
  Calendar, 
  Search, 
  MoreVertical, 
  Play, 
  CheckCircle, 
  SkipForward, 
  Loader2,
  Filter,
  Users,
  Clock,
  ClipboardCheck,
  ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';

interface QueueEntry {
  id: string;
  tokenNumber: number;
  status: string;
  patientName: string;
  appointmentId: string;
  timeSlot: string;
}

export default function ReceptionistQueue() {
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const fetchQueue = async () => {
    setIsLoading(true);
    try {
      const response = await api.get(`/queue?date=${date}`);
      setQueue(response.data);
    } catch (error) {
      toast.error('Failed to sync today\'s queue');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, [date]);

  const updateStatus = async (id: string, newStatus: string) => {
    setIsUpdating(id);
    try {
      await api.patch(`/queue/${id}`, { status: newStatus });
      toast.success(`Patient moved to ${newStatus.replace('_', ' ')}`);
      fetchQueue();
    } catch (error) {
      toast.error('Workflow update failed');
    } finally {
      setIsUpdating(null);
    }
  };

  const statusIcons: any = {
    waiting: { icon: Clock, color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30' },
    in_progress: { icon: Play, color: 'text-indigo-500', bg: 'bg-indigo-100 dark:bg-indigo-900/30' },
    done: { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
    skipped: { icon: SkipForward, color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-900/30' }
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="animate-in fade-in slide-in-from-left-4 duration-500">
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
            Live <span className="text-primary italic">Workflow.</span>
          </h1>
          <p className="text-slate-500 font-medium">Managing patient arrivals and room allocations.</p>
        </div>
        
        <div className="flex items-center gap-4 bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
           {[
             { label: 'Waiting', count: queue.filter(q => q.status === 'waiting').length, color: 'bg-amber-500' },
             { label: 'In Service', count: queue.filter(q => q.status === 'in_progress').length, color: 'bg-indigo-500' },
             { label: 'Completed', count: queue.filter(q => q.status === 'done').length, color: 'bg-emerald-500' }
           ].map((stat, i) => (
             <div key={i} className="px-4 py-2 flex items-center gap-3 border-r last:border-0 border-slate-100 dark:border-slate-800">
                <span className={`w-2 h-2 rounded-full ${stat.color} animate-pulse`} />
                <div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">{stat.label}</p>
                   <p className="text-lg font-black text-slate-900 dark:text-white leading-none">{stat.count}</p>
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* Date & Search Bar */}
      <div className="glass p-5 rounded-[2.5rem] flex flex-col md:flex-row gap-4 items-center shadow-xl border border-white/20">
        <div className="relative w-full md:w-64">
           <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
           <input 
             type="date" 
             value={date}
             onChange={(e) => setDate(e.target.value)}
             className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 font-bold"
           />
        </div>
        <div className="relative flex-1">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
           <input 
             type="text" 
             placeholder="Search patient by name..." 
             className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 font-bold"
           />
        </div>
        <button className="hidden md:flex items-center gap-2 px-6 py-4 bg-slate-100 dark:bg-slate-800 rounded-2xl text-slate-500 font-bold hover:bg-slate-200 transition-colors">
          <Filter className="w-5 h-5" /> Filters
        </button>
      </div>

      {/* Queue List */}
      {isLoading ? (
        <div className="space-y-4">
           {[1, 2, 3].map(i => <div key={i} className="h-28 bg-white dark:bg-slate-900 rounded-[2.5rem] animate-pulse" />)}
        </div>
      ) : queue.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-24 text-center border-2 border-dashed border-slate-200 dark:border-slate-800">
           <Users className="w-16 h-16 text-slate-200 mx-auto mb-6" />
           <h2 className="text-2xl font-black text-slate-900 dark:text-white">No Visits Found</h2>
           <p className="text-slate-500 font-medium">There are no appointments scheduled for this date.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {queue.map((entry) => {
            const StatusIcon = statusIcons[entry.status]?.icon || Clock;
            return (
              <div 
                key={entry.id}
                className="group bg-white dark:bg-slate-900 p-6 lg:p-8 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-slate-800/50 hover:shadow-2xl transition-all flex flex-col md:flex-row items-center gap-8 relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-2 h-full ${statusIcons[entry.status]?.bg?.split(' ')[0].replace('bg-', 'bg-') || 'bg-slate-300'}`} />
                
                <div className="flex flex-col items-center justify-center min-w-[100px] border-r border-slate-100 dark:border-slate-800 pr-8">
                   <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Token</p>
                   <p className="text-5xl font-black text-primary tracking-tighter italic">#{entry.tokenNumber}</p>
                </div>

                <div className="flex-1 space-y-2 text-center md:text-left">
                   <div className="flex flex-col md:flex-row md:items-center gap-3">
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-none">{entry.patientName}</h3>
                      <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest w-fit mx-auto md:mx-0 ${statusIcons[entry.status]?.bg} ${statusIcons[entry.status]?.color}`}>
                        {entry.status.replace('_', ' ')}
                      </span>
                   </div>
                   <div className="flex items-center justify-center md:justify-start gap-4 text-slate-500 font-bold text-sm">
                      <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-emerald-500" /> {entry.timeSlot}</span>
                      <span className="flex items-center gap-1.5"><ClipboardCheck className="w-4 h-4 text-indigo-500" /> Appt: {entry.appointmentId.slice(0, 8)}</span>
                   </div>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                   {entry.status === 'waiting' && (
                     <button 
                       onClick={() => updateStatus(entry.id, 'in_progress')}
                       disabled={!!isUpdating}
                       className="px-6 py-4 bg-primary text-white rounded-2xl font-black text-sm flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.05] active:scale-95 transition-all"
                     >
                       {isUpdating === entry.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
                       Call Patient
                     </button>
                   )}
                   {entry.status === 'in_progress' && (
                     <button 
                       onClick={() => updateStatus(entry.id, 'done')}
                       disabled={!!isUpdating}
                       className="px-6 py-4 bg-emerald-500 text-white rounded-2xl font-black text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 hover:scale-[1.05] active:scale-95 transition-all"
                     >
                       <CheckCircle className="w-4 h-4" /> Finish
                     </button>
                   )}
                   {entry.status !== 'done' && entry.status !== 'skipped' && (
                     <button 
                       onClick={() => updateStatus(entry.id, 'skipped')}
                       disabled={!!isUpdating}
                       className="px-6 py-4 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-2xl font-bold text-sm flex items-center gap-2 hover:bg-red-50 hover:text-red-500 transition-all"
                     >
                       <SkipForward className="w-4 h-4" /> Skip
                     </button>
                   )}
                   <button className="p-4 text-slate-300 hover:text-slate-600 rounded-2xl transition-all">
                      <MoreVertical className="w-6 h-6" />
                   </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
