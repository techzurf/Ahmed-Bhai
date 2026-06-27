import { ScreenWrapper } from '../components/ScreenWrapper';
import { Droplet, MapPin, Phone, Search } from 'lucide-react';

export function BloodDonation() {
  return (
    <ScreenWrapper title="Blood Donors">
      <div className="bg-red-500 text-white rounded-3xl p-6 shadow-xl shadow-red-500/20 text-center">
        <Droplet size={48} className="mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">Be a Lifesaver</h2>
        <p className="text-red-100 text-sm mb-6">Your blood can give someone another chance at life.</p>
        <button className="w-full bg-white text-red-500 font-bold py-3 rounded-xl shadow-sm active:scale-95 transition-transform">
          Register as Donor
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input 
          type="text" 
          placeholder="Search blood group or location..." 
          className="w-full bg-surface border border-light-gray rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:outline-none focus:border-primary transition-colors"
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900">Urgent Requests</h3>
        
        {[
          { group: 'O+', location: 'City Hospital', distance: '2 km away', urgent: true },
          { group: 'A-', location: 'Central Clinic', distance: '5 km away', urgent: true },
          { group: 'B+', location: 'General Hospital', distance: '8 km away', urgent: false },
        ].map((item, i) => (
          <div key={i} className="bg-surface p-4 rounded-2xl border border-light-gray flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-xl ${item.urgent ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-700'}`}>
                {item.group}
              </div>
              <div>
                <h4 className="font-bold text-gray-900 flex items-center">
                  {item.location}
                  {item.urgent && <span className="ml-2 text-[10px] bg-red-500 text-white px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Urgent</span>}
                </h4>
                <p className="text-sm text-gray-500 flex items-center mt-1">
                  <MapPin size={14} className="mr-1" /> {item.distance}
                </p>
              </div>
            </div>
            <button className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center active:scale-95 transition-transform">
              <Phone size={18} />
            </button>
          </div>
        ))}
      </div>
    </ScreenWrapper>
  );
}
