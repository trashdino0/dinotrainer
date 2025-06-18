
import React, { createContext, useContext, useState } from 'react';

interface AccessibilityContextType {
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  fontWeight: 'light' | 'normal' | 'bold';
  setFontWeight: (weight: 'light' | 'normal' | 'bold') => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return context;
};

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [highContrast, setHighContrast] = useState(false);
  const [fontWeight, setFontWeight] = useState<'light' | 'normal' | 'bold'>('normal');

  return (
    <AccessibilityContext.Provider value={{ highContrast, setHighContrast, fontWeight, setFontWeight }}>
      {children}
    </AccessibilityContext.Provider>
  );
};
