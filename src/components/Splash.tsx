import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface SplashProps {
  onFinish: () => void;
}

export function Splash({ onFinish }: SplashProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 bg-gradient-to-br from-primary to-primary-dark flex flex-col items-center justify-center text-white"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Simple geometric pattern hint */}
        <div className="absolute top-0 right-0 w-64 h-64 border-[40px] border-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 border-[60px] border-gold/5 rounded-full translate-y-1/3 -translate-x-1/3"></div>
      </div>
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="relative z-10 flex flex-col items-center"
      >
        <img
          src="https://res.cloudinary.com/dv16a8l1l/image/upload/v1782547740/WhatsApp_Image_2026-06-04_at_12.58.27_abgfzj.jpg"
          alt="Ahmed"
          className="w-24 h-24 rounded-full border-[3px] border-surface object-cover shadow-2xl mb-6 bg-surface"
        />
        <h1 className="text-3xl font-bold tracking-tight mb-2">Ahmed</h1>
        <h2 className="text-xl font-medium text-gold-light mb-8">Community Connect</h2>
        <div className="w-12 h-1 bg-gold rounded-full opacity-50"></div>
      </motion.div>
    </motion.div>
  );
}
