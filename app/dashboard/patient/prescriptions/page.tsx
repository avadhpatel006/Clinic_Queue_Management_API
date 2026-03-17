'use client';

import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Search, 
  Pill, 
  Calendar, 
  Clock, 
  Printer, 
  Share2,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';

interface Prescription {
  id: string;
  doctor: string;
  date: string;
  diagnosis: string;
  medicines: { name: string; dosage: string; frequency: string; duration: string }[];
  instructions: string;
}

export default function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    async function fetchPrescriptions() {
      try {
        const response = await api.get('/prescriptions/my');
        const data = Array.isArray(response.data) ? response.data : response.data.prescriptions || [];
        setPrescriptions(data);
      } catch (error) {
        toast.error('Failed to load your prescriptions');
      } finally {
        setIsLoading(false);
      }
    }
    fetchPrescriptions();
  }, []);

  const handlePrint = (id: string) => {
    toast.success(`Preparing print layout for ${id}`);
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        {[1, 2].map((i) => (
          <div key={i} className="h-64 bg-slate-200 dark:bg-slate-800 rounded-[2.5rem] animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white">Prescriptions</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Your active and past medication plans from your doctors.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded-xl font-bold border border-indigo-100 dark:border-indigo-900/50">
            <AlertCircle className="w-5 h-5" />
            2 Active Plans
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {prescriptions.map((px) => (
          <div key={px.id} className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl shadow-slate-200/50 dark:shadow-none">
            <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="p-4 bg-primary/10 text-primary rounded-[1.5rem]">
                  <Pill className="w-8 h-8" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white">{px.diagnosis}</h2>
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-black uppercase tracking-widest text-slate-500">#{px.id}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-slate-500 dark:text-slate-400 font-medium">
                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {px.date}</span>
                    <span className="flex items-center gap-1.5"><FileText className="w-4 h-4" /> {px.doctor}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handlePrint(px.id)}
                  className="flex items-center gap-2 px-5 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold transition-all hover:scale-105 active:scale-95"
                >
                  <Printer className="w-4 h-4" />
                  Print
                </button>
                <button className="p-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-8">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                      <th className="pb-4">Medicine Name</th>
                      <th className="pb-4">Dosage</th>
                      <th className="pb-4">Frequency</th>
                      <th className="pb-4">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {px.medicines.map((med, i) => (
                      <tr key={i} className="group">
                        <td className="py-5 font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                            {med.name}
                          </div>
                        </td>
                        <td className="py-5 text-slate-600 dark:text-slate-400 font-medium">{med.dosage}</td>
                        <td className="py-5">
                          <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-lg text-xs font-bold">
                            {med.frequency}
                          </span>
                        </td>
                        <td className="py-5 text-slate-600 dark:text-slate-400 font-medium">{med.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {px.instructions && (
                <div className="mt-8 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-l-4 border-indigo-500">
                  <p className="text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">Doctor's Instructions</p>
                  <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{px.instructions}</p>
                </div>
              )}
            </div>

            <div className="px-8 py-5 bg-slate-50 dark:bg-slate-800/30 flex items-center justify-between">
              <p className="text-xs font-bold text-slate-400 italic">Digitally signed by {px.doctor}</p>
              <button className="text-primary text-xs font-black flex items-center gap-1 hover:underline">
                View Pharmacist Copy <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
