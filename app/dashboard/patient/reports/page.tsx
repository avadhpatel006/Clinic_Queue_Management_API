'use client';

import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Search, 
  Download, 
  Eye, 
  Calendar, 
  Clock, 
  Filter,
  FileDown,
  CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';

interface MedicalReport {
  id: string;
  title: string;
  doctor: string;
  date: string;
  type: string;
  fileSize: string;
}

export default function ReportsPage() {
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    async function fetchReports() {
      try {
        const response = await api.get('/reports/my');
        // Handle both Array and Object with data field
        const data = Array.isArray(response.data) ? response.data : response.data.reports || [];
        setReports(data);
      } catch (error) {
        toast.error('Failed to load medical reports');
      } finally {
        setIsLoading(false);
      }
    }
    fetchReports();
  }, []);

  const handleDownload = (title: string) => {
    toast.info(`Starting download: ${title}`);
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-64 bg-slate-200 dark:bg-slate-800 rounded-[2.5rem] animate-pulse" />
        ))}
      </div>
    );
  }

  const filteredReports = reports.filter(r => 
    r.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.doctor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white">Medical Reports</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Access and download your diagnostic results and clinical reports.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-xl font-bold border border-emerald-100 dark:border-emerald-900/50">
            <CheckCircle2 className="w-5 h-5" />
            All Reports Validated
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl shadow-slate-200/50 dark:shadow-none">
        <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-6 justify-between items-center">
          <div className="relative w-full sm:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-none rounded-[1.25rem] focus:ring-2 focus:ring-primary/20 transition-all font-medium text-slate-900 dark:text-white"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-5 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
              <Filter className="w-5 h-5" />
              Filter
            </button>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report) => (
            <div key={report.id} className="group p-6 bg-slate-50 dark:bg-slate-800/50 rounded-[2rem] border-2 border-transparent hover:border-primary/20 hover:bg-white dark:hover:bg-slate-800 transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                <button 
                  onClick={() => handleDownload(report.title)}
                  className="p-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 hover:scale-110 active:scale-95 transition-all"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col h-full gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-indigo-500 text-white rounded-2xl">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-black text-slate-900 dark:text-white truncate text-lg">{report.title}</h3>
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">{report.type}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Doctor</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-300 truncate">{report.doctor}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Date</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{report.date}</p>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">{report.fileSize}</span>
                  <button className="text-primary text-sm font-black hover:underline underline-offset-4 flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

