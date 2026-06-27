import { motion } from 'motion/react';
import { Award, ChevronRight, Clock, Heart, QrCode, Settings, ShieldCheck } from 'lucide-react';
import { currentUser } from '../data';
import { useNavigation } from '../NavigationContext';

export function Profile() {
  const { navigate } = useNavigation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-6 px-4 max-w-md mx-auto space-y-6"
    >
      <div className="flex items-center justify-between px-2">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Profile</h1>
        <button onClick={() => navigate('settings')} className="w-10 h-10 rounded-full bg-surface shadow-sm border border-light-gray flex items-center justify-center text-gray-600 active:scale-95 transition-transform">
          <Settings size={20} />
        </button>
      </div>

      {/* Membership Card */}
      <div 
        onClick={() => navigate('founder')}
        className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-6 shadow-xl shadow-primary/20 text-white cursor-pointer active:scale-[0.98] transition-transform"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold opacity-10 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4"></div>
        
        <div className="relative z-10 flex justify-between items-start mb-8">
          <div>
            <h2 className="text-gold-light text-xs font-bold tracking-widest uppercase mb-1">Membership Card</h2>
            <p className="text-white/80 text-sm font-medium">{currentUser.memberId}</p>
          </div>
          <button className="bg-white/20 backdrop-blur-md p-2.5 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors active:scale-95">
            <QrCode size={24} className="text-white" />
          </button>
        </div>

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-14 h-14 rounded-full border-[3px] border-surface object-cover shadow-lg bg-surface" />
            <div>
              <h3 className="text-xl font-bold">{currentUser.name}</h3>
              <p className="text-primary-100 text-sm font-medium">{currentUser.role}</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-wider text-white/60 font-bold mb-1">Status</span>
            <div className="bg-gold text-primary-dark text-xs font-bold px-3 py-1 rounded-full shadow-sm">
              {currentUser.volunteerLevel}
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div onClick={() => navigate('volunteer')} className="cursor-pointer bg-surface p-6 rounded-3xl shadow-sm border border-light-gray flex flex-col items-center group hover:border-blue-100 transition-colors">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Clock size={28} strokeWidth={2.5} />
          </div>
          <span className="text-3xl font-bold text-gray-900 tracking-tight">{currentUser.serviceHours}</span>
          <span className="text-[11px] uppercase tracking-wider text-gray-500 font-bold mt-1.5">Service Hours</span>
        </div>
        <div onClick={() => navigate('events')} className="cursor-pointer bg-surface p-6 rounded-3xl shadow-sm border border-light-gray flex flex-col items-center group hover:border-emerald-100 transition-colors">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Heart size={28} strokeWidth={2.5} />
          </div>
          <span className="text-3xl font-bold text-gray-900 tracking-tight">{currentUser.eventsJoined}</span>
          <span className="text-[11px] uppercase tracking-wider text-gray-500 font-bold mt-1.5">Events Joined</span>
        </div>
      </div>

      {/* Menu */}
      <div className="bg-surface rounded-3xl shadow-sm border border-light-gray overflow-hidden">
        {[
          { icon: ShieldCheck, label: 'Volunteer Dashboard', color: 'text-primary', route: 'volunteer' },
          { icon: Award, label: 'Certificates & Rewards', color: 'text-gold', route: 'volunteer' },
          { icon: Heart, label: 'My Donations', color: 'text-rose-500', route: 'blood_donation' },
        ].map((item, index) => (
          <button key={index} onClick={() => navigate(item.route)} className="w-full flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors active:bg-gray-100">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                <item.icon size={20} className={item.color} />
              </div>
              <span className="text-sm font-bold text-gray-900">{item.label}</span>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}
