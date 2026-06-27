import { createContext, useContext, useState, ReactNode } from 'react';

type Screen = {
  name: string;
  params?: any;
};

interface NavigationContextType {
  currentScreen: Screen;
  navigate: (name: string, params?: any) => void;
  goBack: () => void;
  resetToTab: (tabName: string) => void;
}

export const NavigationContext = createContext<NavigationContextType | null>(null);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<Screen[]>([{ name: 'home' }]);

  const navigate = (name: string, params?: any) => {
    setStack((prev) => [...prev, { name, params }]);
    window.scrollTo(0, 0);
  };

  const goBack = () => {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  };

  const resetToTab = (tabName: string) => {
    setStack([{ name: tabName }]);
    window.scrollTo(0, 0);
  };

  const currentScreen = stack[stack.length - 1];

  return (
    <NavigationContext.Provider value={{ currentScreen, navigate, goBack, resetToTab }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('useNavigation must be used within NavigationProvider');
  return context;
}
