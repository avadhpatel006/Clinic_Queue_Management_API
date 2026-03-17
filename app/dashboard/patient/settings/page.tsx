'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { 
  User, 
  Mail, 
  Lock, 
  Bell, 
  Shield, 
  Save,
  Phone,
  Heart
} from 'lucide-react';
import { toast } from 'sonner';

export default function PatientSettingsPage() {
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Profile updated successfully');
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
          <p className="text-primary font-bold tracking-wider uppercase text-xs mb-2">My Profile</p>
          <h1 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white">Account Settings</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Manage your personal information and health preferences.</p>
        </div>
        <div className="px-5 py-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <Heart className="w-5 h-5 text-rose-500" />
          <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Regular Patient</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          {[
            { id: 'profile', label: 'Personal Info', icon: User },
            { id: 'security', label: 'Security', icon: Lock },
            { id: 'notifications', label: 'Alerts', icon: Bell },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                tab.id === 'profile' 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="md:col-span-2 space-y-8">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 lg:p-10 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8" />
            
            <h2 className="text-xl font-bold mb-8 flex items-center gap-2 relative z-10">
              <User className="text-primary" />
              Personal Details
            </h2>

            <form onSubmit={handleSaveProfile} className="space-y-6 relative z-10">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 dark:text-slate-400 ml-1">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                      className="w-full pl-8 pr-4 py-3 bg-transparent border-b-2 border-slate-200 dark:border-slate-800 focus:border-primary focus:outline-none transition-all font-bold text-lg text-slate-900 dark:text-white"
                      placeholder="Your Name"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 dark:text-slate-400 ml-1">Email Address</label>
                  <div className="relative group">
                    <Mail className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                    <input
                      type="email"
                      value={profileData.email}
                      disabled
                      className="w-full pl-8 pr-4 py-3 bg-transparent border-b-2 border-slate-100 dark:border-slate-900 cursor-not-allowed opacity-50 font-bold text-lg text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 dark:text-slate-400 ml-1">Phone Number</label>
                  <div className="relative group">
                    <Phone className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="w-full pl-8 pr-4 py-3 bg-transparent border-b-2 border-slate-200 dark:border-slate-800 focus:border-primary focus:outline-none transition-all font-bold text-lg text-slate-900 dark:text-white"
                      placeholder="Your Phone"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full md:w-auto px-10 py-4 bg-primary text-white rounded-2xl font-bold hover:scale-[1.05] active:scale-[0.95] transition-all disabled:opacity-50 shadow-lg shadow-primary/30 flex items-center justify-center gap-2"
                >
                  {isSaving ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  Update Profile
                </button>
              </div>
            </form>
          </div>

          <div className="bg-slate-950 rounded-[2.5rem] p-10 text-white relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent" />
            <div className="relative z-10 space-y-4">
              <Shield className="w-10 h-10 text-indigo-400" />
              <h3 className="text-2xl font-bold">Privacy Controls</h3>
              <p className="text-slate-400 font-medium max-w-sm">We take your data privacy seriously. Manage how your medical records are shared with healthcare providers.</p>
              <button className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold transition-all backdrop-blur-md">
                Manage Privacy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
