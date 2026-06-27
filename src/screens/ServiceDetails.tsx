import { ScreenWrapper } from '../components/ScreenWrapper';
import { useNavigation } from '../NavigationContext';
import { services } from '../data';
import { Droplet, HeartPulse, GraduationCap, Utensils, Users, Baby, Siren, Handshake, CheckCircle } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Droplet,
  HeartPulse,
  GraduationCap,
  Utensils,
  Users,
  Baby,
  Siren,
  Handshake,
};

export function ServiceDetails() {
  const { currentScreen, goBack, navigate } = useNavigation();
  const serviceId = currentScreen.params?.id || '1';
  const service = services.find(s => s.id === serviceId) || services[0];
  
  const Icon = iconMap[service.iconName] || Handshake;

  return (
    <ScreenWrapper title="Service Details" noPadding>
      <div className="relative h-64 bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60 z-10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 z-0"></div>
        <div className="absolute bottom-6 left-6 right-6 z-20 flex items-end space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30 text-white">
            <Icon size={32} />
          </div>
          <div className="text-white pb-1">
            <h1 className="text-2xl font-bold leading-tight mb-1">{service.title}</h1>
            <p className="text-white/80 text-sm font-medium">{service.description}</p>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-md mx-auto space-y-8 -mt-4 relative z-30 bg-bg rounded-t-3xl">
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-900">About this Service</h3>
          <p className="text-gray-600 leading-relaxed">
            Our {service.title.toLowerCase()} program is dedicated to providing essential support to those in need within our community. We believe in building a stronger, more resilient society through targeted assistance and compassionate care.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-900">Eligibility & Requirements</h3>
          <ul className="space-y-3">
            {[
              'Must be a registered community member',
              'Valid identification required',
              'Subject to verification by our team',
            ].map((req, i) => (
              <li key={i} className="flex items-start space-x-3">
                <CheckCircle size={20} className="text-primary shrink-0 mt-0.5" />
                <span className="text-gray-700">{req}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-6">
          <button 
            onClick={() => navigate('request_help')}
            className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary/20 active:scale-95 transition-all text-lg"
          >
            Apply for Assistance
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}
