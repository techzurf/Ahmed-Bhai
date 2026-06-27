import { motion } from 'motion/react';
import { Calendar, MapPin, Users } from 'lucide-react';
import { upcomingEvents } from '../data';

export function Events() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-6 px-4 max-w-md mx-auto space-y-6"
    >
      <div className="px-2 mb-2">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Updates</h1>
        <p className="text-gray-500 mt-2 text-sm font-medium">Join our upcoming events and campaigns.</p>
      </div>

      <div className="space-y-5">
        {upcomingEvents.map((event, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={event.id}
            className="bg-surface rounded-3xl overflow-hidden shadow-sm border border-light-gray"
          >
            <div className="relative h-56">
              <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm flex items-center space-x-1">
                 <Users size={14} className="text-primary" />
                 <span>{event.attendees} attending</span>
              </div>
              <div className="absolute bottom-5 left-5 right-5">
                <h3 className="text-2xl font-bold text-white leading-tight mb-2">{event.title}</h3>
                <div className="flex flex-col space-y-2 text-sm text-white/90 font-medium">
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} className="text-gold-light" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin size={16} className="text-primary-100" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between bg-surface">
                <span className="text-sm text-gray-500 font-medium px-2">Free Entry</span>
                <button className="bg-primary text-white px-8 py-3 rounded-2xl text-sm font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all hover:bg-primary-dark">
                  Register Now
                </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
