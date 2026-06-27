import { ScreenWrapper } from '../components/ScreenWrapper';
import { Moon, Sunrise, Sunset, BookOpen, Quote } from 'lucide-react';

export function IslamicCorner() {
  const prayerTimes = [
    { name: 'Fajr', time: '5:12 AM', icon: Sunrise },
    { name: 'Dhuhr', time: '1:30 PM', icon: Sunset },
    { name: 'Asr', time: '4:45 PM', icon: Sunset },
    { name: 'Maghrib', time: '7:15 PM', icon: Moon },
    { name: 'Isha', time: '8:45 PM', icon: Moon },
  ];

  return (
    <ScreenWrapper title="Islamic Corner">
      <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-6 text-white shadow-xl shadow-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 border-[24px] border-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <h2 className="text-gold-light text-xs font-bold tracking-[0.2em] uppercase mb-4">Prayer Times</h2>
          <div className="grid grid-cols-5 gap-2">
            {prayerTimes.map((prayer, i) => {
              const Icon = prayer.icon;
              return (
                <div key={i} className="flex flex-col items-center bg-white/10 rounded-xl py-3 px-1 backdrop-blur-md">
                  <Icon size={18} className="text-gold-light mb-2" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{prayer.name}</span>
                  <span className="text-xs font-medium mt-1">{prayer.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-surface p-6 rounded-3xl border border-light-gray shadow-sm relative overflow-hidden">
           <div className="absolute top-4 right-4 text-primary/10">
              <Quote size={48} />
           </div>
           <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-4">
                 <BookOpen size={20} className="text-primary" />
                 <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Daily Hadith</h3>
              </div>
              <p className="text-gray-700 leading-relaxed italic">"The best of you are those who are best to their families, and I am the best of you to my family."</p>
              <p className="text-xs text-gray-400 font-bold mt-4 uppercase tracking-wider">- Sunan al-Tirmidhi</p>
           </div>
        </div>

        <div className="bg-surface p-6 rounded-3xl border border-light-gray shadow-sm relative overflow-hidden">
           <div className="absolute top-4 right-4 text-gold/10">
              <Quote size={48} />
           </div>
           <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-4">
                 <BookOpen size={20} className="text-gold" />
                 <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Daily Dua</h3>
              </div>
              <p className="text-2xl font-serif text-right text-gray-900 leading-loose mb-4">رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ</p>
              <p className="text-gray-700 leading-relaxed text-sm">"Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire."</p>
              <p className="text-xs text-gray-400 font-bold mt-4 uppercase tracking-wider">- Quran 2:201</p>
           </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}
