import { ScreenWrapper } from '../components/ScreenWrapper';
import { HeartHandshake, ShieldCheck, Clock, Award, Star } from 'lucide-react';

export function Volunteer() {
  return (
    <ScreenWrapper title="Volunteer Dashboard">
      <div className="bg-primary text-white rounded-3xl p-6 shadow-xl shadow-primary/20">
        <h2 className="text-xl font-bold mb-1">Your Impact</h2>
        <p className="text-primary-100 text-sm mb-6">Thank you for making a difference.</p>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-3xl font-bold">1,240</span>
            <p className="text-xs text-primary-100 uppercase tracking-wider font-bold mt-1">Hours Served</p>
          </div>
          <div>
            <span className="text-3xl font-bold">45</span>
            <p className="text-xs text-primary-100 uppercase tracking-wider font-bold mt-1">Events Joined</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900">Opportunities</h3>
        
        {[
          { title: 'Weekend Food Drive', date: 'Next Saturday', points: 50 },
          { title: 'Community Cleanup', date: 'Sunday Morning', points: 30 },
          { title: 'Elderly Care Visit', date: 'Flexible', points: 100 },
        ].map((item, i) => (
          <div key={i} className="bg-surface p-4 rounded-2xl border border-light-gray flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <HeartHandshake size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.date}</p>
              </div>
            </div>
            <button className="bg-primary/10 text-primary font-bold px-4 py-2 rounded-xl text-sm active:scale-95 transition-transform">
              Join
            </button>
          </div>
        ))}
      </div>
    </ScreenWrapper>
  );
}
