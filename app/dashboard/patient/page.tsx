'use client';

import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { 
  PlusCircle, 
  Calendar, 
  FileText, 
  Clock, 
  ChevronRight, 
  Stethoscope, 
  Activity,
  ArrowRight,
  ClipboardCheck
} from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

interface Appointment {
  id: string;
  date: string;
  timeSlot: string;
  status: string;
  tokenNumber: number;
}

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchAppointments() {
      try {
        const response = await api.get('/appointments/my');
        setAppointments(response.data);
      } catch (error) {
        toast.error('Failed to load appointments');
      } finally {
        setIsLoading(false);
      }
    }
    fetchAppointments();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'waiting': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case 'in_progress': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400';
      case 'done': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400';
    }
  };

  return (
    <div className="space-y-10 pb-10">
      {/* Hero Welcome */}
      <div className="relative bg-slate-900 rounded-[3rem] p-10 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[100px] rounded-full -mr-48 -mt-48" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center md:text-left">
            <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight tracking-tighter">
              Your Health, <br/><span className="text-primary italic">Our Priority.</span>
            </h1>
            <p className="text-slate-400 font-medium max-w-md">Schedule your next consultation or view your medical history in just a few clicks.</p>
            <div className="pt-4 flex flex-wrap justify-center md:justify-start gap-4">
              <Link 
                href="/dashboard/patient/appointments/book"
                className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-2xl font-black shadow-lg shadow-primary/20 transition-all flex items-center gap-2 group active:scale-95"
              >
                <PlusCircle className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                Book New Slot
              </Link>
              <Link 
                href="/dashboard/patient/appointments"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-2xl font-bold transition-all backdrop-blur-md"
              >
                View History
              </Link>
            </div>
          </div>
          <div className="hidden lg:block p-8 bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/10 shadow-2xl">
             <Calendar className="w-40 h-40 text-primary opacity-80" />
          </div>
        </div>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Appointments Preview */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3">
              Upcoming Visits
              <span className="text-sm font-bold text-slate-400">({appointments.filter(a => a.status !== 'done').length})</span>
            </h2>
            <Link href="/dashboard/patient/appointments" className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {isLoading ? (
              [1, 2].map(i => <div key={i} className="h-24 bg-white dark:bg-slate-900 rounded-3xl animate-pulse" />)
            ) : appointments.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-800">
                <p className="text-slate-500 font-bold italic">No upcoming appointments found.</p>
              </div>
            ) : (
              appointments.filter(a => a.status !== 'done').slice(0, 3).map((app) => (
                <div key={app.id} className="group bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-6 hover:shadow-xl transition-all cursor-pointer">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-800 flex flex-col items-center justify-center text-primary border border-slate-100 dark:border-slate-700 font-black">
                    <span className="text-xs uppercase tracking-widest text-slate-400 -mb-1">{new Date(app.date).toLocaleDateString(undefined, { month: 'short' })}</span>
                    <span className="text-2xl">{new Date(app.date).getDate()}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                       <p className="text-lg font-black text-slate-900 dark:text-white">General Consultation</p>
                       <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-slate-500 font-medium text-sm">
                      <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {app.timeSlot}</span>
                      <span className="flex items-center gap-1.5"><ClipboardCheck className="w-3.5 h-3.5 text-emerald-500" /> Token #{app.tokenNumber}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-6 h-6 text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Access Sidebar */}
        <div className="space-y-6">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Medical Vault</h2>
          <div className="grid grid-cols-1 gap-4">
            {[
              { label: 'My Prescriptions', icon: FileText, color: 'text-indigo-500', bg: 'bg-indigo-500/10', href: '/dashboard/patient/prescriptions' },
              { label: 'Lab Reports', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-500/10', href: '/dashboard/patient/reports' },
              { label: 'Queue Status', icon: Stethoscope, color: 'text-amber-500', bg: 'bg-amber-500/10', href: '/dashboard/patient/appointments' },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="group p-6 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 hover:border-primary/30 transition-all flex items-center gap-4">
                <div className={`p-4 ${item.bg} ${item.color} rounded-2xl group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <p className="font-black text-slate-900 dark:text-white leading-none mb-1">{item.label}</p>
                  <p className="text-xs text-slate-500 font-medium italic">Click to view records</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
