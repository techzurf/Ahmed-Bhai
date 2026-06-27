import { ScreenWrapper } from '../components/ScreenWrapper';
import { Siren, PhoneCall, MapPin, AlertTriangle } from 'lucide-react';

export function Emergency() {
  return (
    <ScreenWrapper title="Emergency Relief">
      <div className="bg-red-500 text-white rounded-3xl p-8 shadow-xl shadow-red-500/20 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
        <AlertTriangle size={64} className="mx-auto mb-4 relative z-10" />
        <h2 className="text-2xl font-bold mb-2 relative z-10">Emergency Hub</h2>
        <p className="text-red-100 text-sm mb-8 relative z-10 font-medium">Immediate assistance for critical situations and disaster relief.</p>
        
        <button className="w-full bg-white text-red-600 font-bold py-4 rounded-2xl shadow-lg active:scale-95 transition-transform flex items-center justify-center space-x-2 text-lg relative z-10">
          <PhoneCall size={24} />
          <span>Call Helpline Now</span>
        </button>
      </div>

      <div className="space-y-4 mt-6">
        <h3 className="text-lg font-bold text-gray-900">Active Relief Operations</h3>
        
        {[
          { title: 'Flood Relief Camp', location: 'Northern District', status: 'Critical', need: 'Food & Medicine' },
          { title: 'Winter Blanket Drive', location: 'City Outskirts', status: 'Ongoing', need: 'Blankets' },
        ].map((item, i) => (
          <div key={i} className="bg-surface p-5 rounded-3xl border border-light-gray shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <h4 className="font-bold text-gray-900 text-lg">{item.title}</h4>
              <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full ${item.status === 'Critical' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                {item.status}
              </span>
            </div>
            <div className="space-y-2 text-sm text-gray-600 font-medium mb-4">
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-gray-400" />
                <span>{item.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Siren size={16} className="text-gray-400" />
                <span>Need: {item.need}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button className="bg-gray-100 text-gray-700 font-bold py-2.5 rounded-xl text-sm active:scale-95 transition-transform">Details</button>
              <button className="bg-primary/10 text-primary font-bold py-2.5 rounded-xl text-sm active:scale-95 transition-transform">Volunteer</button>
            </div>
          </div>
        ))}
      </div>
    </ScreenWrapper>
  );
}
