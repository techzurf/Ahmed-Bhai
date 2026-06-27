import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { useNavigation } from '../NavigationContext';
import { ReactNode } from 'react';

interface ScreenWrapperProps {
  title: string;
  children: ReactNode;
  rightAction?: ReactNode;
  noPadding?: boolean;
}

export function ScreenWrapper({ title, children, rightAction, noPadding = false }: ScreenWrapperProps) {
  const { goBack } = useNavigation();

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="min-h-screen bg-bg pb-24"
    >
      <div className="sticky top-0 z-50 bg-surface/90 backdrop-blur-lg border-b border-light-gray px-4 h-14 flex items-center justify-between">
        <button onClick={goBack} className="p-2 -ml-2 text-gray-600 hover:text-primary active:scale-95 transition-transform">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-900 absolute left-1/2 -translate-x-1/2">{title}</h1>
        <div className="w-10 flex justify-end">
          {rightAction}
        </div>
      </div>
      <div className={`${noPadding ? '' : 'p-4 max-w-md mx-auto space-y-6'}`}>
        {children}
      </div>
    </motion.div>
  );
}
