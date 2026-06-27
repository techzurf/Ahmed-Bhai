import { ScreenWrapper } from '../components/ScreenWrapper';
import { Bell, CheckCircle } from 'lucide-react';

export function Notifications() {
  const notifications = [
    { title: 'Request Approved', desc: 'Your recent medical assistance request has been approved.', time: '2h ago', read: false, type: 'success' },
    { title: 'Upcoming Event', desc: 'Blood donation camp is happening tomorrow at City Hall.', time: '5h ago', read: false, type: 'info' },
    { title: 'New Message', desc: 'Ahmed sent a message to all volunteers.', time: '1d ago', read: true, type: 'message' },
    { title: 'Profile Updated', desc: 'Your volunteer hours have been successfully synced.', time: '2d ago', read: true, type: 'system' },
  ];

  return (
    <ScreenWrapper title="Notifications">
      <div className="space-y-4">
        {notifications.map((notif, i) => (
          <div key={i} className={`bg-surface p-4 rounded-2xl border ${notif.read ? 'border-light-gray' : 'border-primary/20 bg-primary/5'} flex items-start space-x-4 transition-colors`}>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
              notif.type === 'success' ? 'bg-green-100 text-green-500' :
              notif.type === 'info' ? 'bg-blue-100 text-blue-500' :
              notif.type === 'message' ? 'bg-gold-light/20 text-gold' :
              'bg-gray-100 text-gray-500'
            }`}>
              {notif.type === 'success' ? <CheckCircle size={20} /> : <Bell size={20} />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h4 className={`text-sm font-bold ${notif.read ? 'text-gray-700' : 'text-gray-900'}`}>{notif.title}</h4>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{notif.time}</span>
              </div>
              <p className={`text-sm mt-1 ${notif.read ? 'text-gray-500' : 'text-gray-700 font-medium'}`}>{notif.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </ScreenWrapper>
  );
}
