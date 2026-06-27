import { ScreenWrapper } from '../components/ScreenWrapper';
import { Settings as SettingsIcon, Bell, Shield, Globe, CircleHelp, LogOut, ChevronRight } from 'lucide-react';
import { useNavigation } from '../NavigationContext';

export function Settings() {
  const { resetToTab } = useNavigation();
  
  const settingsGroups = [
    {
      title: 'Preferences',
      items: [
        { icon: Globe, label: 'Language', value: 'English' },
        { icon: Bell, label: 'Notifications', value: 'On' },
      ]
    },
    {
      title: 'Privacy & Security',
      items: [
        { icon: Shield, label: 'Privacy Policy' },
        { icon: CircleHelp, label: 'Help & Support' },
      ]
    }
  ];

  return (
    <ScreenWrapper title="Settings">
      <div className="space-y-6">
        {settingsGroups.map((group, i) => (
          <div key={i}>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 px-4">{group.title}</h3>
            <div className="bg-surface rounded-3xl border border-light-gray overflow-hidden">
              {group.items.map((item, j) => (
                <button key={j} className="w-full flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors active:bg-gray-100">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100 text-gray-600">
                      <item.icon size={20} />
                    </div>
                    <span className="text-sm font-bold text-gray-900">{item.label}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {item.value && <span className="text-sm font-medium text-gray-500">{item.value}</span>}
                    <ChevronRight size={20} className="text-gray-300" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="pt-4">
          <button 
            onClick={() => resetToTab('home')}
            className="w-full bg-red-50 text-red-500 font-bold py-4 rounded-2xl border border-red-100 active:scale-95 transition-all flex items-center justify-center space-x-2"
          >
            <LogOut size={20} />
            <span>Log Out</span>
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}
