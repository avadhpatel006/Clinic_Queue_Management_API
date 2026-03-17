'use client';

import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { 
  Building2, 
  Users, 
  UserPlus, 
  Activity, 
  ArrowUpRight, 
  TrendingUp,
  CreditCard,
  Clock
} from 'lucide-react';
import { toast } from 'sonner';

interface ClinicInfo {
  name: string;
  code: string;
  doctorCount: number;
  receptionistCount: number;
  patientCount: number;
}

export default function AdminDashboard() {
  const [clinic, setClinic] = useState<ClinicInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchClinicInfo() {
      try {
        const response = await api.get('/admin/clinic');
        setClinic(response.data);
      } catch (error) {
        toast.error('Failed to load clinic information');
      } finally {
        setIsLoading(false);
      }
    }
    fetchClinicInfo();
  }, []);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-44 bg-white dark:bg-slate-900 rounded-[2rem] animate-pulse" />
        ))}
      </div>
    );
  }

  const stats = [
    { label: 'Total Doctors', value: clinic?.doctorCount || 0, icon: Activity, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { label: 'Receptionists', value: clinic?.receptionistCount || 0, icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Registered Patients', value: clinic?.patientCount || 0, icon: UserPlus, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  ];

  return (
    <div className="space-y-10">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-primary font-bold tracking-wider uppercase text-xs mb-2">Administrative Control</p>
          <h1 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white leading-tight">
            Clinic <span className="text-primary uppercase tracking-tighter">{clinic?.name}</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Manage your clinical operations and staff from a central hub.</p>
        </div>
        <div className="px-5 py-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Clinic Code: {clinic?.code}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-8 rounded-[2.5rem] shadow-xl border border-white/20 dark:border-white/5 hover:scale-[1.02] transition-all bg-white/40 dark:bg-slate-900/40 relative overflow-hidden group">
            <div className={stat.bg + " absolute top-0 right-0 w-32 h-32 rounded-bl-[5rem] -mr-8 -mt-8 transition-transform group-hover:scale-110 duration-700"} />
            <div className="relative z-10">
              <div className={`p-4 ${stat.bg} ${stat.color} rounded-2xl inline-flex mb-6 shadow-sm`}>
                <stat.icon className="w-7 h-7" />
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-bold text-sm tracking-wide uppercase italic ml-1">{stat.label}</p>
              <div className="flex items-baseline gap-2 mt-2">
                <h3 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">{stat.value}</h3>
                <TrendingUp className="w-5 h-5 text-emerald-500 mb-1" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Secondary Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 dark:bg-slate-800 rounded-[3rem] p-10 text-white relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent" />
          <div className="relative z-10 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black">Plan Overview</h2>
              <CreditCard className="w-8 h-8 text-indigo-400" />
            </div>
            <div className="space-y-2">
              <p className="text-slate-400 font-medium">Current Membership</p>
              <p className="text-4xl font-bold tracking-tight">Enterprise Elite</p>
            </div>
            <div className="pt-4 flex gap-4">
              <button className="px-6 py-3 bg-white text-slate-900 rounded-2xl font-bold text-sm hover:bg-slate-100 transition-colors flex items-center gap-2 group/btn">
                Manage Billing
                <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black">Operating Hours</h2>
              <Clock className="w-8 h-8 text-emerald-500" />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Morning</p>
                <p className="text-xl font-bold">09:00 - 13:00</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Evening</p>
                <p className="text-xl font-bold">16:00 - 20:00</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm font-medium">Staff schedule is automatically managed based on these slots.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
