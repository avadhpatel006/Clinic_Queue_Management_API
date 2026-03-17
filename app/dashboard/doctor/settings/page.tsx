'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { 
  User, 
  Mail, 
  Lock, 
  Bell, 
  Save,
  Phone,
  Stethoscope,
  Award
} from 'lucide-react';
import { toast } from 'sonner';

export default function DoctorSettingsPage() {
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    specialization: 'General Physician',
  });

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Professional profile updated');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white">Professional Settings</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Manage your medical license, specialization, and account info.</p>
        </div>
        <div className="px-5 py-3 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20 flex items-center gap-3">
          <Award className="w-5 h-5 text-primary-foreground/80" />
          <span className="text-sm font-bold">Verified Practitioner</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          {[
            { id: 'profile', label: 'Identity', icon: User },
            { id: 'professional', label: 'Credentials', icon: Stethoscope },
            { id: 'security', label: 'Security', icon: Lock },
            { id: 'notifications', label: 'Critical Alerts', icon: Bell },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                tab.id === 'profile' 
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xl' 
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="md:col-span-2 space-y-8">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 lg:p-10 border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden">
            <h2 className="text-xl font-bold mb-8 flex items-center gap-2">
              <Stethoscope className="text-primary" />
              Doctor Profile
            </h2>

            <form onSubmit={handleSaveProfile} className="space-y-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary/50 focus:bg-white dark:focus:bg-slate-800 rounded-2xl transition-all font-bold text-slate-900 dark:text-white outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Specialization</label>
                  <input
                    type="text"
                    value={profileData.specialization}
                    onChange={(e) => setProfileData({...profileData, specialization: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary/50 focus:bg-white dark:focus:bg-slate-800 rounded-2xl transition-all font-bold text-slate-900 dark:text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Work Email</label>
                    <input
                      type="email"
                      value={profileData.email}
                      disabled
                      className="w-full px-5 py-4 bg-slate-100 dark:bg-slate-900 border-2 border-transparent rounded-2xl cursor-not-allowed opacity-60 font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Contact Phone</label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary/50 focus:bg-white dark:focus:bg-slate-800 rounded-2xl transition-all font-bold text-slate-900 dark:text-white outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-white py-5 rounded-2xl font-black hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-xl shadow-primary/20"
                >
                  {isSaving ? 'Updating...' : 'Save Professional Profile'}
                  {!isSaving && <Save className="w-5 h-5" />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
