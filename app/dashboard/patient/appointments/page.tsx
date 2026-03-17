'use client';

import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  ChevronRight, 
  FileText, 
  Activity, 
  ArrowLeft,
  Search,
  CheckCircle2,
  X,
  Stethoscope,
  ClipboardList
} from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

interface AppointmentRecord {
  id: string;
  date: string;
  timeSlot: string;
  status: string;
  tokenNumber: number;
  prescription?: any;
  report?: any;
}

export default function MyAppointments() {
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentRecord | null>(null);

  const fetchAppointments = async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/appointments/my');
      setAppointments(response.data);
    } catch (error) {
      toast.error('Failed to load your health records');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'waiting': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case 'in_progress': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400';
      case 'done': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'skipped': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400';
    }
  };

  const handleViewDetails = async (id: string) => {
    try {
      const response = await api.get(`/appointments/${id}`);
      setSelectedAppointment(response.data);
    } catch (error) {
      toast.error('Failed to load appointment details');
    }
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
            Health <span className="text-primary italic">Journals.</span>
          </h1>
          <p className="text-slate-500 font-medium">Tracking your visits, prescriptions, and diagnostics.</p>
        </div>
        <div className="flex items-center gap-3 glass px-6 py-3 rounded-2xl border border-white/20">
           <Search className="w-5 h-5 text-slate-400" />
           <input 
             type="text" 
             placeholder="Search records..." 
             className="bg-transparent border-none outline-none text-sm font-bold w-40"
           />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-44 bg-white dark:bg-slate-900 rounded-[2.5rem] animate-pulse" />)}
        </div>
      ) : appointments.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-20 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 shadow-xl">
          <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-10 h-10 text-slate-300" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">No Records Yet</h2>
          <p className="text-slate-500 font-medium mb-8">Start your journey by booking your first consultation.</p>
          <Link href="/dashboard/patient/appointments/book" className="px-8 py-4 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/20">
            Book Appointment
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
          {appointments.map((app) => (
            <div 
              key={app.id} 
              onClick={() => handleViewDetails(app.id)}
              className="group bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-xl border border-slate-100 dark:border-slate-800/50 hover:border-primary/50 transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="relative z-10 flex items-start gap-6">
                <div className="w-20 h-20 rounded-[2rem] bg-slate-50 dark:bg-slate-800 flex flex-col items-center justify-center text-primary border border-slate-100 dark:border-slate-700 font-black shadow-inner">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 -mb-1">{new Date(app.date).toLocaleDateString(undefined, { month: 'short' })}</span>
                  <span className="text-3xl tracking-tighter">{new Date(app.date).getDate()}</span>
                </div>
                
                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-current opacity-80 ${getStatusColor(app.status)}`}>
                      {app.status}
                    </span>
                    <span className="text-slate-400 font-black text-xs uppercase tracking-widest">Token #{app.tokenNumber}</span>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors">General Consultation</h3>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2 font-bold text-slate-500 text-sm">
                      <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> {app.timeSlot}</span>
                      <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-emerald-500" /> Main Clinic</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    {app.status === 'done' && (
                      <>
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg text-xs font-black uppercase tracking-widest">
                          <FileText className="w-3 h-3" /> Rx Ready
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-lg text-xs font-black uppercase tracking-widest">
                          <Activity className="w-3 h-3" /> Results
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 right-10 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all">
                <ChevronRight className="w-8 h-8 text-primary" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-10 bg-slate-950/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[3rem] shadow-2xl border border-white/20 overflow-hidden animate-in zoom-in-95 duration-500 max-h-[90vh] overflow-y-auto">
            <div className="p-10 relative">
              <button 
                onClick={() => setSelectedAppointment(null)}
                className="absolute top-10 right-10 p-3 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="space-y-10">
                <div className="flex items-center gap-6">
                  <div className="p-5 bg-primary/10 rounded-3xl">
                    <ClipboardList className="w-10 h-10 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">Visit Summary</h2>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1 italic">Record ID: {selectedAppointment.id.slice(0, 8)}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                   <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700">
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Consultation Date</p>
                      <p className="text-lg font-black text-slate-900 dark:text-white">{new Date(selectedAppointment.date).toLocaleDateString(undefined, { dateStyle: 'long' })}</p>
                   </div>
                   <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700">
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Arrival Window</p>
                      <p className="text-lg font-black text-slate-900 dark:text-white">{selectedAppointment.timeSlot}</p>
                   </div>
                </div>

                {/* Prescription Section */}
                <div className="space-y-4">
                   <div className="flex items-center gap-3 text-indigo-500">
                     <FileText className="w-6 h-6" />
                     <h3 className="text-xl font-black">Prescription (Rx)</h3>
                   </div>
                   {selectedAppointment.prescription ? (
                     <div className="bg-white dark:bg-slate-900 border-2 border-indigo-100 dark:border-indigo-900/30 p-8 rounded-[2rem] space-y-6 shadow-xl shadow-indigo-500/5">
                        <div className="space-y-4">
                          <p className="text-xs font-black text-indigo-400 uppercase tracking-widest">Medicines</p>
                          <p className="font-bold text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{selectedAppointment.prescription.medicines}</p>
                        </div>
                        {selectedAppointment.prescription.notes && (
                          <div className="space-y-2 border-t border-indigo-50 dark:border-indigo-900/20 pt-4">
                             <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Doctor&apos;s Notes</p>
                             <p className="italic text-slate-500 dark:text-slate-400 text-sm font-medium">{selectedAppointment.prescription.notes}</p>
                          </div>
                        )}
                     </div>
                   ) : (
                     <p className="px-8 py-10 bg-slate-50 dark:bg-slate-800 rounded-[2rem] text-center italic text-slate-400 font-medium">Rx not yet issued by doctor.</p>
                   )}
                </div>

                {/* Report Section */}
                <div className="space-y-4">
                   <div className="flex items-center gap-3 text-emerald-500">
                     <Activity className="w-6 h-6" />
                     <h3 className="text-xl font-black">Clinical Report</h3>
                   </div>
                   {selectedAppointment.report ? (
                     <div className="bg-white dark:bg-slate-900 border-2 border-emerald-100 dark:border-emerald-900/30 p-8 rounded-[2rem] space-y-6 shadow-xl shadow-emerald-500/5">
                        <div className="grid grid-cols-2 gap-8">
                           <div className="space-y-2">
                             <p className="text-xs font-black text-emerald-400 uppercase tracking-widest">Diagnosis</p>
                             <p className="font-black text-slate-800 dark:text-slate-200">{selectedAppointment.report.diagnosis}</p>
                           </div>
                           <div className="space-y-2">
                             <p className="text-xs font-black text-emerald-400 uppercase tracking-widest">Tests Recommended</p>
                             <p className="font-bold text-slate-700 dark:text-slate-300">{selectedAppointment.report.tests || 'None'}</p>
                           </div>
                        </div>
                        {selectedAppointment.report.remarks && (
                          <div className="space-y-2 border-t border-emerald-50 dark:border-emerald-900/20 pt-4">
                             <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Observations</p>
                             <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">{selectedAppointment.report.remarks}</p>
                          </div>
                        )}
                     </div>
                   ) : (
                     <p className="px-8 py-10 bg-slate-50 dark:bg-slate-800 rounded-[2rem] text-center italic text-slate-400 font-medium">Diagnostics pending completion.</p>
                   )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
