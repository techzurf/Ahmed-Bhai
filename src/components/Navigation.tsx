import { Bell, HeartHandshake, Home, UserCircle, Users } from 'lucide-react';
import { TabType } from '../types';

interface NavigationProps {
  currentTab: TabType;
  onChangeTab: (tab: TabType) => void;
}

export function Navigation({ currentTab, onChangeTab }: NavigationProps) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'services', icon: HeartHandshake, label: 'Services' },
    { id: 'community', icon: Users, label: 'Community' },
    { id: 'events', icon: Bell, label: 'Updates' },
    { id: 'profile', icon: UserCircle, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-lg border-t border-light-gray pb-safe z-50">
      <div className="flex justify-around items-center h-[72px] max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeTab(item.id as TabType)}
              className="flex flex-col items-center justify-center w-full h-full space-y-1.5 focus:outline-none"
            >
              <div className={`relative p-1 rounded-full transition-all duration-300 ${isActive ? 'text-primary' : 'text-gray-400 hover:text-gray-600'}`}>
                {isActive && (
                  <span className="absolute inset-0 bg-primary/10 rounded-full scale-125 animate-in zoom-in duration-300"></span>
                )}
                <Icon
                  size={24}
                  className="relative z-10"
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </div>
              <span
                className={`text-[10px] transition-all duration-300 ${
                  isActive ? 'text-primary font-bold tracking-wide' : 'text-gray-500 font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
