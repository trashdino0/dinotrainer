
import React, { createContext, useContext, useState } from 'react';

interface SoundContextType {
  volume: number;
  setVolume: (volume: number) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export const useSoundSettings = () => {
  const context = useContext(SoundContext);
  if (!context) throw new Error('useSoundSettings must be used within SoundProvider');
  return context;
};

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [volume, setVolume] = useState(0.3);
  const [soundEnabled, setSoundEnabled] = useState(true);

  return (
    <SoundContext.Provider value={{ volume, setVolume, soundEnabled, setSoundEnabled }}>
      {children}
    </SoundContext.Provider>
  );
};
