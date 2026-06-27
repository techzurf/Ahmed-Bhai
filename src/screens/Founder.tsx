import { ScreenWrapper } from '../components/ScreenWrapper';
import { currentUser } from '../data';
import { Mail, MapPin, Globe, Phone, ExternalLink } from 'lucide-react';

export function Founder() {
  return (
    <ScreenWrapper title="About Founder" noPadding>
      <div className="relative h-80 bg-primary">
        <img src={currentUser.avatar} alt="Ahmed" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-transparent"></div>
        <div className="absolute bottom-6 left-6 right-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-1">Ahmed</h1>
          <p className="text-primary font-bold text-lg">Community Leader & Founder</p>
        </div>
      </div>

      <div className="p-6 max-w-md mx-auto space-y-8">
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider text-xs">Vision</h3>
          <p className="text-gray-800 text-xl font-medium leading-relaxed italic">
            "To build a self-sustaining community where every individual has access to healthcare, education, and the opportunity to thrive."
          </p>
        </div>

        <div className="bg-surface p-6 rounded-3xl border border-light-gray shadow-sm space-y-6">
           <h3 className="text-lg font-bold text-gray-900">Biography</h3>
           <p className="text-gray-600 leading-relaxed text-sm">
             With over a decade of experience in humanitarian work, Ahmed founded Community Connect to bridge the gap between those who want to help and those in need. His leadership has inspired thousands of volunteers to dedicate their time to public welfare.
           </p>
           
           <div className="pt-4 border-t border-gray-100 space-y-4">
              <div className="flex items-center space-x-3 text-gray-600">
                <MapPin size={20} className="text-gray-400" />
                <span className="text-sm font-medium">Headquarters, Central District</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <Mail size={20} className="text-gray-400" />
                <span className="text-sm font-medium">contact@communityconnect.org</span>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div className="bg-gradient-to-br from-gold to-gold-light p-5 rounded-3xl text-white shadow-lg">
             <span className="text-3xl font-bold">12+</span>
             <p className="text-xs font-bold uppercase tracking-wider mt-1 opacity-90">Years of Service</p>
           </div>
           <div className="bg-gradient-to-br from-primary to-primary-dark p-5 rounded-3xl text-white shadow-lg">
             <span className="text-3xl font-bold">50k</span>
             <p className="text-xs font-bold uppercase tracking-wider mt-1 opacity-90">Lives Impacted</p>
           </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}
