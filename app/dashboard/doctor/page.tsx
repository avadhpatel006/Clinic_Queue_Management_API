'use client';

import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { 
  Stethoscope, 
  Users, 
  FilePlus, 
  ClipboardList, 
  CheckCircle2, 
  Loader2, 
  ChevronRight,
  Clock,
  Activity,
  User,
  X,
  Plus
} from 'lucide-react';
import { toast } from 'sonner';

interface DoctorQueueEntry {
  id: string;
  tokenNumber: number;
  status: string;
  patientName: string;
  appointmentId: string;
  timeSlot: string;
}

export default function DoctorDashboard() {
  const [queue, setQueue] = useState<DoctorQueueEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEntry, setSelectedEntry] = useState<DoctorQueueEntry | null>(null);
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [prescriptionData, setPrescriptionData] = useState({ medicines: '', notes: '' });
  const [reportData, setReportData] = useState({ diagnosis: '', tests: '', remarks: '' });

  const fetchQueue = async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/doctor/queue');
      setQueue(response.data);
    } catch (error) {
      toast.error('Failed to sync patient queue');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const handleAddPrescription = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEntry) return;

    setIsSubmitting(true);
    try {
      await api.post(`/prescriptions/${selectedEntry.appointmentId}`, prescriptionData);
      toast.success('Prescription added successfully');
      setIsPrescriptionModalOpen(false);
      setPrescriptionData({ medicines: '', notes: '' });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to add prescription');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEntry) return;

    setIsSubmitting(true);
    try {
      await api.post(`/reports/${selectedEntry.appointmentId}`, reportData);
      toast.success('Clinical report added successfully');
      setIsReportModalOpen(false);
      setReportData({ diagnosis: '', tests: '', remarks: '' });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to add report');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-10 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
            Clinical <span className="text-primary italic">Desk.</span>
          </h1>
          <p className="text-slate-500 font-medium">Review patient history and update clinical records.</p>
        </div>
        <div className="bg-indigo-500 rounded-3xl p-6 text-white shadow-xl shadow-indigo-500/20 flex items-center gap-6">
           <div className="p-3 bg-white/20 rounded-2xl">
              <Users className="w-8 h-8" />
           </div>
           <div>
              <p className="text-xs font-black uppercase tracking-widest text-indigo-100">Patients Pending</p>
              <p className="text-3xl font-black">{queue.filter(q => q.status !== 'done').length}</p>
           </div>
        </div>
      </div>

      {/* Queue List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {isLoading ? (
          [1, 2, 3, 4].map(i => <div key={i} className="h-44 bg-white dark:bg-slate-900 rounded-[3rem] animate-pulse" />)
        ) : queue.length === 0 ? (
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-[3rem] p-24 text-center border-2 border-dashed border-slate-200 dark:border-slate-800">
             <ClipboardList className="w-16 h-16 text-slate-200 mx-auto mb-6" />
             <h2 className="text-2xl font-black text-slate-900 dark:text-white">Empty Queue</h2>
             <p className="text-slate-500 font-medium">No patients are currently in the queue for today.</p>
          </div>
        ) : (
          queue.map((entry) => (
            <div 
              key={entry.id}
              className={`group bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-xl border transition-all relative overflow-hidden ${
                entry.status === 'in_progress' ? 'border-indigo-500/50 ring-2 ring-indigo-500/10' : 'border-slate-100 dark:border-slate-800/50'
              }`}
            >
              <div className="relative z-10 space-y-6">
                 <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                       <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary font-black text-xl shadow-inner border border-slate-100 dark:border-slate-700">
                          #{entry.tokenNumber}
                       </div>
                       <div>
                          <h3 className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors">{entry.patientName}</h3>
                          <p className="text-xs font-black uppercase tracking-widest text-slate-400 italic">Token Generated: {entry.timeSlot}</p>
                       </div>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      entry.status === 'in_progress' ? 'bg-indigo-500 text-white animate-pulse' : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                    }`}>
                      {entry.status.replace('_', ' ')}
                    </span>
                 </div>

                 <div className="flex flex-wrap gap-3 pt-2">
                    <button 
                      onClick={() => { setSelectedEntry(entry); setIsPrescriptionModalOpen(true); }}
                      className="px-6 py-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-all border border-indigo-100 dark:border-indigo-800"
                    >
                      <FilePlus className="w-4 h-4" /> Add Rx
                    </button>
                    <button 
                      onClick={() => { setSelectedEntry(entry); setIsReportModalOpen(true); }}
                      className="px-6 py-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-all border border-emerald-100 dark:border-emerald-800"
                    >
                      <Activity className="w-4 h-4" /> Add Report
                    </button>
                    <button className="ml-auto p-3 text-slate-300 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all">
                       <ChevronRight className="w-6 h-6" />
                    </button>
                 </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Prescription Modal */}
      {isPrescriptionModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-10 bg-slate-950/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-[3rem] shadow-2xl border border-white/20 overflow-hidden animate-in zoom-in-95 duration-500">
            <div className="p-10">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                    <div className="p-3 bg-indigo-500 rounded-2xl text-white shadow-lg shadow-indigo-500/20">
                      <FilePlus className="w-6 h-6" />
                    </div>
                    Prescription
                  </h2>
                  <p className="text-slate-500 font-medium">Issue medical advice for <span className="text-primary font-bold italic">{selectedEntry?.patientName}</span></p>
                </div>
                <button onClick={() => setIsPrescriptionModalOpen(false)} className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleAddPrescription} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Medicines & Dosage</label>
                  <textarea 
                    required
                    rows={4}
                    value={prescriptionData.medicines}
                    onChange={(e) => setPrescriptionData({...prescriptionData, medicines: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-3xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold resize-none"
                    placeholder="E.g. Paracetamol 500mg (1-0-1) for 5 days"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Additional Notes</label>
                  <textarea 
                    rows={3}
                    value={prescriptionData.notes}
                    onChange={(e) => setPrescriptionData({...prescriptionData, notes: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-3xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold resize-none"
                    placeholder="E.g. Take after meals, avoid cold water."
                  />
                </div>
                <div className="pt-4">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-5 bg-indigo-500 text-white rounded-[2rem] font-black shadow-lg shadow-indigo-500/20 hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 group active:scale-[0.98] disabled:opacity-70"
                  >
                    {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                      <>
                        Sign & Issue Rx
                        <CheckCircle2 className="w-6 h-6 group-hover:scale-110 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-10 bg-slate-950/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-[3rem] shadow-2xl border border-white/20 overflow-hidden animate-in zoom-in-95 duration-500">
            <div className="p-10">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                    <div className="p-3 bg-emerald-500 rounded-2xl text-white shadow-lg shadow-emerald-500/20">
                      <Activity className="w-6 h-6" />
                    </div>
                    Clinical Report
                  </h2>
                  <p className="text-slate-500 font-medium">Diagnostic findings for <span className="text-primary font-bold italic">{selectedEntry?.patientName}</span></p>
                </div>
                <button onClick={() => setIsReportModalOpen(false)} className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleAddReport} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Diagnosis</label>
                  <input 
                    required
                    value={reportData.diagnosis}
                    onChange={(e) => setReportData({...reportData, diagnosis: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold"
                    placeholder="E.g. Acute Viral Fever"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Tests Recommended</label>
                  <input 
                    value={reportData.tests}
                    onChange={(e) => setReportData({...reportData, tests: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold"
                    placeholder="E.g. CBC, Widal Test"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Observations / Remarks</label>
                  <textarea 
                    rows={3}
                    value={reportData.remarks}
                    onChange={(e) => setReportData({...reportData, remarks: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-3xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold resize-none"
                    placeholder="Doctor's personal observations..."
                  />
                </div>
                <div className="pt-4">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-5 bg-emerald-500 text-white rounded-[2rem] font-black shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 group active:scale-[0.98] disabled:opacity-70"
                  >
                    {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                      <>
                        Save Analysis
                        <CheckCircle2 className="w-6 h-6 group-hover:scale-110 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
