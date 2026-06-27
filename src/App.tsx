import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navigation } from './components/Navigation';
import { Splash } from './components/Splash';
import { Community } from './screens/Community';
import { Events } from './screens/Events';
import { Home } from './screens/Home';
import { Profile } from './screens/Profile';
import { Services } from './screens/Services';
import { Volunteer } from './screens/Volunteer';
import { BloodDonation } from './screens/BloodDonation';
import { RequestHelp } from './screens/RequestHelp';
import { Notifications } from './screens/Notifications';
import { IslamicCorner } from './screens/IslamicCorner';
import { ServiceDetails } from './screens/ServiceDetails';
import { Founder } from './screens/Founder';
import { Settings } from './screens/Settings';
import { Emergency } from './screens/Emergency';
import { TabType } from './types';
import { NavigationProvider, useNavigation } from './NavigationContext';

function MainApp() {
  const { currentScreen, resetToTab } = useNavigation();
  const screenName = currentScreen.name;
  
  // Map screen names back to tabs if they match bottom nav items
  const activeTab: TabType | null = ['home', 'services', 'community', 'events', 'profile'].includes(screenName) 
    ? (screenName as TabType) 
    : null;

  return (
    <div className="min-h-screen">
      <main>
        <AnimatePresence mode="wait">
          {screenName === 'home' && <motion.div key="home"><Home /></motion.div>}
          {screenName === 'services' && <motion.div key="services"><Services /></motion.div>}
          {screenName === 'community' && <motion.div key="community"><Community /></motion.div>}
          {screenName === 'events' && <motion.div key="events"><Events /></motion.div>}
          {screenName === 'profile' && <motion.div key="profile"><Profile /></motion.div>}
          
          {/* Detailed Screens */}
          {screenName === 'volunteer' && <Volunteer key="volunteer" />}
          {screenName === 'blood_donation' && <BloodDonation key="blood_donation" />}
          {screenName === 'request_help' && <RequestHelp key="request_help" />}
          {screenName === 'notifications' && <Notifications key="notifications" />}
          {screenName === 'islamic_corner' && <IslamicCorner key="islamic_corner" />}
          {screenName === 'service_details' && <ServiceDetails key="service_details" />}
          {screenName === 'founder' && <Founder key="founder" />}
          {screenName === 'settings' && <Settings key="settings" />}
          {screenName === 'emergency' && <Emergency key="emergency" />}
        </AnimatePresence>
      </main>
      
      {/* Show bottom nav only on main tab screens */}
      <AnimatePresence>
        {activeTab && (
          <motion.div 
            initial={{ y: 100 }} 
            animate={{ y: 0 }} 
            exit={{ y: 100 }} 
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-50"
          >
            <Navigation currentTab={activeTab} onChangeTab={resetToTab} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="min-h-screen bg-bg text-gray-900 font-sans selection:bg-primary/20 selection:text-primary">
      <NavigationProvider>
        <AnimatePresence mode="wait">
          {showSplash ? (
            <motion.div key="splash" exit={{ opacity: 0 }}>
              <Splash onFinish={() => setShowSplash(false)} />
            </motion.div>
          ) : (
            <motion.div key="app" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen">
              <MainApp />
            </motion.div>
          )}
        </AnimatePresence>
      </NavigationProvider>
    </div>
  );
}

