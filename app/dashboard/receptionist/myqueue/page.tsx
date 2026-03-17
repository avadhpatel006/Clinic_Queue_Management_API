'use client';

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  MoreVertical,
  UserPlus,
  Play,
  CheckCircle
} from 'lucide-react';
import { toast } from 'sonner';

import api from '@/lib/api';

interface QueuePatient {
  id: string;
  name: string;
  token: string;
  status: string;
  time: string;
  doctor: string;
}

export default function MyQueuePage() {
  const [patients, setPatients] = useState<QueuePatient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchQueue = async () => {
    try {
      const response = await api.get('/queue');
      const data = response.data.map((item: any) => ({
        id: item.id,
        name: item.patientName || item.patient?.name || 'Wait-list Patient',
        token: `T-${item.tokenNumber || '000'}`,
        status: item.status,
        time: item.timeSlot || '00:00',
        doctor: item.doctorName || 'General Staff'
      }));
      setPatients(data);
    } catch (error) {
      toast.error('Failed to sync live queue');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();
    const interval = setInterval(fetchQueue, 30000);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await api.patch(`/queue/${id}`, { status: newStatus });
      toast.success(`Patient moved to ${newStatus.replace('_', ' ')}`);
      fetchQueue();
    } catch (error) {
      toast.error('Workflow update failed');
    }
  };

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.token.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white">Live Queue</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Manage patient arrivals and token flow in real-time.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-4 bg-primary text-white rounded-[1.5rem] font-bold shadow-lg shadow-primary/25 hover:scale-[1.02] transition-all">
          <UserPlus className="w-5 h-5" />
          New Walk-in
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Waiting', value: patients.filter(p => p.status === 'waiting').length, icon: Clock, color: 'text-amber-500' },
          { label: 'In Progress', value: patients.filter(p => p.status === 'in-progress').length, icon: Play, color: 'text-indigo-500' },
          { label: 'Completed Today', value: patients.filter(p => p.status === 'completed').length, icon: CheckCircle, color: 'text-emerald-500' },
          { label: 'Total Tokens', value: patients.length, icon: Users, color: 'text-slate-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
              <span className="text-2xl font-black">{stat.value}</span>
            </div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl shadow-slate-200/50 dark:shadow-none">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search by name or token..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all font-medium"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-500 hover:text-primary transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50">
                <th className="p-6 text-sm font-black text-slate-500 uppercase tracking-widest">Token</th>
                <th className="p-6 text-sm font-black text-slate-500 uppercase tracking-widest">Patient</th>
                <th className="p-6 text-sm font-black text-slate-500 uppercase tracking-widest">Doctor</th>
                <th className="p-6 text-sm font-black text-slate-500 uppercase tracking-widest">Status</th>
                <th className="p-6 text-sm font-black text-slate-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="p-6">
                    <span className="px-4 py-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-xl font-black text-sm">
                      {patient.token}
                    </span>
                  </td>
                  <td className="p-6">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 dark:text-white">{patient.name}</span>
                      <span className="text-xs text-slate-500 font-medium">{patient.time}</span>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className="font-bold text-slate-600 dark:text-slate-400">{patient.doctor}</span>
                  </td>
                  <td className="p-6">
                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${
                      patient.status === 'in-progress' 
                        ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400' 
                        : patient.status === 'completed'
                        ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400'
                        : 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400'
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        patient.status === 'in-progress' ? 'bg-indigo-500 animate-pulse' : 
                        patient.status === 'completed' ? 'bg-emerald-500' : 'bg-amber-500'
                      }`} />
                      {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {patient.status === 'waiting' && (
                        <button 
                          onClick={() => updateStatus(patient.id, 'in-progress')}
                          className="p-2 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded-lg transition-colors"
                        >
                          <Play className="w-5 h-5" />
                        </button>
                      )}
                      {patient.status === 'in-progress' && (
                        <button 
                          onClick={() => updateStatus(patient.id, 'completed')}
                          className="p-2 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950 rounded-lg transition-colors"
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </button>
                      )}
                      <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
