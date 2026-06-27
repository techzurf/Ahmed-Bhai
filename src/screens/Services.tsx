import { ElementType } from 'react';
import { motion } from 'motion/react';
import { Baby, Droplet, GraduationCap, Handshake, HeartPulse, Siren, Users, Utensils } from 'lucide-react';
import { services } from '../data';
import { useNavigation } from '../NavigationContext';

const iconMap: Record<string, ElementType> = {
  Droplet,
  HeartPulse,
  GraduationCap,
  Utensils,
  Users,
  Baby,
  Siren,
  Handshake,
};

export function Services() {
  const { navigate } = useNavigation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-6 px-4 max-w-md mx-auto space-y-6"
    >
      <div className="px-2">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Our Services</h1>
        <p className="text-gray-500 mt-2 text-sm">Empowering communities through dedicated support and welfare programs.</p>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {services.map((service, index) => {
          const Icon = iconMap[service.iconName] || Handshake;
          return (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={service.id}
              onClick={() => navigate('service_details', { id: service.id })}
              className="bg-surface p-6 rounded-3xl shadow-sm border border-light-gray flex flex-col group transition-all cursor-pointer active:scale-[0.98]"
            >
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 rounded-[22px] bg-primary/5 flex items-center justify-center shrink-0 border border-primary/10">
                  <Icon className="text-primary" size={32} strokeWidth={2} />
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-xl font-bold text-gray-900 leading-tight mb-1">{service.title}</h3>
                  <p className="text-[15px] text-gray-500 leading-relaxed font-medium">{service.description}</p>
                </div>
              </div>
              <div className="mt-5 pt-5 border-t border-gray-50/80 flex justify-end">
                <button className="bg-primary/10 text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-xl text-sm font-bold transition-colors active:scale-95 shadow-sm">
                  Apply Now
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
