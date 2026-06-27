import { motion } from 'motion/react';
import { ArrowRight, Bell, Droplet, GraduationCap, Handshake, HeartPulse, ShieldAlert, Siren, Users, Utensils } from 'lucide-react';
import { currentUser, quickStats, recentActivities } from '../data';
import { useNavigation } from '../NavigationContext';

export function Home() {
  const { navigate, resetToTab } = useNavigation();

  const quickActions = [
    { label: 'Volunteer', icon: Handshake, color: 'text-primary', bg: 'bg-primary/10', route: 'volunteer' },
    { label: 'Blood', icon: Droplet, color: 'text-red-500', bg: 'bg-red-50', route: 'blood_donation' },
    { label: 'Request', icon: ShieldAlert, color: 'text-amber-500', bg: 'bg-amber-50', route: 'request_help' },
    { label: 'Education', icon: GraduationCap, color: 'text-blue-500', bg: 'bg-blue-50', route: 'service_details', params: { id: '3' } },
    { label: 'Medical', icon: HeartPulse, color: 'text-emerald-500', bg: 'bg-emerald-50', route: 'service_details', params: { id: '2' } },
    { label: 'Food', icon: Utensils, color: 'text-orange-500', bg: 'bg-orange-50', route: 'service_details', params: { id: '4' } },
    { label: 'Events', icon: Users, color: 'text-purple-500', bg: 'bg-purple-50', action: () => resetToTab('events') },
    { label: 'Emergency', icon: Siren, color: 'text-rose-500', bg: 'bg-rose-50', route: 'emergency' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-4 px-4 max-w-md mx-auto space-y-8"
    >
      {/* Top Bar with Notifications */}
      <div className="flex justify-between items-center px-1 mb-2">
        <div className="flex items-center space-x-2">
          <button onClick={() => navigate('founder')} className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shadow-md overflow-hidden active:scale-95 transition-transform">
            <img src={currentUser.avatar} alt="Logo" className="w-full h-full object-cover" />
          </button>
          <span className="font-bold text-gray-900 tracking-tight">Community Connect</span>
        </div>
        <button onClick={() => navigate('notifications')} className="relative p-2 text-gray-600 hover:text-primary transition-colors focus:outline-none active:scale-95">
          <Bell size={24} />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-bg rounded-full"></span>
        </button>
      </div>

      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-primary text-white shadow-xl shadow-primary/20 cursor-pointer active:scale-[0.98] transition-transform" onClick={() => navigate('founder')}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="p-6 relative z-10 flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-gold-light text-sm font-medium tracking-wide uppercase">Welcome back</h2>
            <h1 className="text-2xl font-bold">{currentUser.name}</h1>
            <p className="text-primary-100 text-sm opacity-90">Building trust through service.</p>
          </div>
          <button className="focus:outline-none active:scale-95 transition-transform" onClick={(e) => { e.stopPropagation(); resetToTab('profile'); }}>
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-full border-[3px] border-surface object-cover shadow-lg bg-surface"
            />
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        {quickStats.map((stat, idx) => (
          <div key={idx} className="bg-surface py-5 px-4 rounded-[24px] shadow-sm border border-light-gray flex flex-col items-center justify-center text-center">
            <span className="text-[26px] font-bold text-primary tracking-tight leading-none">{stat.value}</span>
            <span className="text-[11px] uppercase tracking-wider text-gray-500 font-bold mt-2">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-lg font-bold text-gray-900">Quick Actions</h3>
        </div>
        <div className="grid grid-cols-4 gap-y-6 gap-x-2">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <button 
                key={idx} 
                onClick={() => action.action ? action.action() : navigate(action.route!, action.params)}
                className="flex flex-col items-center space-y-2.5 focus:outline-none group"
              >
                <div className={`w-[60px] h-[60px] rounded-[22px] flex items-center justify-center ${action.bg} shadow-sm active:scale-90 transition-all duration-200 group-hover:shadow-md`}>
                  <Icon className={action.color} size={26} strokeWidth={2.2} />
                </div>
                <span className="text-[11px] font-bold text-gray-600 tracking-wide text-center leading-tight">{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Activities */}
      <div className="space-y-5 mt-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-lg font-bold text-gray-900">Recent Activities</h3>
          <button onClick={() => resetToTab('events')} className="text-sm font-bold text-primary flex items-center bg-primary/5 px-3 py-1.5 rounded-full active:scale-95 transition-transform">
            See all <ArrowRight size={16} className="ml-1" />
          </button>
        </div>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} onClick={() => navigate('events')} className="bg-surface rounded-3xl overflow-hidden shadow-sm border border-light-gray active:scale-[0.98] transition-transform cursor-pointer">
              <div className="relative">
                <img src={activity.image} alt={activity.title} className="w-full h-48 object-cover" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm">
                  {activity.date}
                </div>
              </div>
              <div className="p-5">
                <h4 className="text-lg font-bold text-gray-900 mb-2 leading-tight">{activity.title}</h4>
                <p className="text-sm text-gray-600 line-clamp-2">{activity.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Islamic Corner */}
      <div className="space-y-4 mt-8 pb-6">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-lg font-bold text-gray-900">Islamic Corner</h3>
          <button onClick={() => navigate('islamic_corner')} className="text-sm font-bold text-primary flex items-center bg-primary/5 px-3 py-1.5 rounded-full active:scale-95 transition-transform">
            Explore <ArrowRight size={16} className="ml-1" />
          </button>
        </div>
        <div 
          onClick={() => navigate('islamic_corner')}
          className="bg-gradient-to-br from-primary to-primary-dark p-8 rounded-3xl text-white shadow-xl shadow-primary/10 relative overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
        >
          <div className="absolute top-0 right-0 w-48 h-48 border-[24px] border-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 border-[16px] border-gold/5 rounded-full translate-y-1/2 -translate-x-1/4"></div>
          
          <div className="relative z-10 flex flex-col items-center text-center space-y-5">
            <h4 className="text-gold-light text-xs font-bold tracking-[0.2em] uppercase">Daily Verse</h4>
            <p className="text-xl font-medium leading-relaxed font-serif italic text-white/95">"And whoever saves one - it is as if he had saved mankind entirely."</p>
            <div className="flex items-center space-x-2 text-sm text-primary-100 font-medium">
               <span className="w-6 h-[1px] bg-gold-light/50"></span>
               <span>Quran 5:32</span>
               <span className="w-6 h-[1px] bg-gold-light/50"></span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-24 right-6 md:right-[calc(50%-13rem)] z-40">
        <button onClick={() => navigate('emergency')} className="bg-rose-500 text-white w-14 h-14 rounded-2xl shadow-xl shadow-rose-500/40 flex items-center justify-center active:scale-95 transition-transform hover:bg-rose-600 focus:outline-none">
          <Siren size={28} className="animate-pulse" />
        </button>
      </div>
    </motion.div>
  );
}
