'use client';

import React, { useState } from 'react';
import api from '@/lib/api';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle2, 
  Loader2, 
  ChevronLeft,
  CalendarCheck,
  Stethoscope,
  Info
} from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const TIME_SLOTS = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
  "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM"
];

export default function BookAppointment() {
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !timeSlot) {
      toast.error('Please select both date and time slot');
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post('/appointments', { date, timeSlot });
      toast.success('Appointment booked successfully!');
      router.push('/dashboard/patient/appointments');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Slot already taken or booking failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get today's date in YYYY-MM-DD format for min attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      {/* Breadcrumb */}
      <Link href="/dashboard/patient" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary font-bold transition-colors group">
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Back to Health Terminal
      </Link>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Left: Form */}
        <div className="flex-1 space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight">
              Reserve <br/><span className="text-primary tracking-tighter italic">Your Consultation.</span>
            </h1>
            <p className="text-slate-500 font-medium">Select a date and time slot that works best for you.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Date Selection */}
            <div className="space-y-4">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <CalendarIcon className="w-4 h-4" /> 1. Select Date
              </label>
              <div className="relative group">
                <input 
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-3xl py-6 px-10 outline-none focus:border-primary transition-all font-black text-xl text-slate-900 dark:text-white shadow-xl shadow-slate-200/50 dark:shadow-none"
                  required
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-primary">
                  <CalendarCheck className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Slot Selection */}
            <div className="space-y-4">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <Clock className="w-4 h-4" /> 2. Pick a Time Window
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={`py-4 rounded-2xl font-bold text-sm transition-all border-2 ${
                      timeSlot === slot 
                      ? "bg-primary border-primary text-white shadow-lg shadow-primary/30 scale-95" 
                      : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-primary/50"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !date || !timeSlot}
              className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-primary dark:hover:bg-primary/90 text-white font-black py-6 rounded-3xl shadow-2xl transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50 group"
            >
              {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                <>
                  Confirm Booking
                  <CheckCircle2 className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right: Info Card */}
        <div className="w-full md:w-80 space-y-6">
          <div className="bg-indigo-500 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-indigo-500/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700" />
            <div className="relative z-10 space-y-4">
              <div className="p-3 bg-white/20 rounded-2xl w-fit">
                <Stethoscope className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black">Slot Policy</h3>
              <p className="text-indigo-100 font-medium text-sm leading-relaxed">Appointments are valid for 24 hours. Please arrive 15 minutes prior to your selected slot for check-in.</p>
            </div>
          </div>

          <div className="glass p-8 rounded-[2.5rem] border border-white/20 dark:border-white/5 space-y-4 shadow-xl">
             <div className="flex items-center gap-3 text-amber-500 mb-2">
               <Info className="w-5 h-5" />
               <span className="font-black text-xs uppercase tracking-widest">Notice</span>
             </div>
             <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-relaxed">One appointment per patient per day is allowed. Cancellations must be made 2 hours in advance.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
