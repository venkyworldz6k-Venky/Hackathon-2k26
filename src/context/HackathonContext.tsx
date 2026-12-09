import React, { createContext, useContext, useState, useEffect } from 'react';
import { HackathonConfigData } from '../types';
import { DEFAULT_HACKATHON_CONFIG } from '../config/hackathon';

const STORAGE_KEY = 'proton_ai_agent_hackathon_2026_config_v4';

interface HackathonContextValue {
  config: HackathonConfigData;
  updateConfig: (updater: (prev: HackathonConfigData) => HackathonConfigData) => void;
  resetConfig: () => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
}

const HackathonContext = createContext<HackathonContextValue | undefined>(undefined);

export const HackathonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<HackathonConfigData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_HACKATHON_CONFIG,
          ...parsed,
          links: {
            ...DEFAULT_HACKATHON_CONFIG.links,
            ...(parsed.links || {}),
          },
        };
      }
    } catch {
      // Fallback to default config if localStorage is unavailable or invalid
    }
    return DEFAULT_HACKATHON_CONFIG;
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  const updateConfig = (updater: (prev: HackathonConfigData) => HackathonConfigData) => {
    setConfig((prev) => updater(prev));
  };

  const resetConfig = () => {
    setConfig(DEFAULT_HACKATHON_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <HackathonContext.Provider value={{ config, updateConfig, resetConfig, isAdminOpen, setIsAdminOpen }}>
      {children}
    </HackathonContext.Provider>
  );
};

export const useHackathonConfig = (): HackathonContextValue => {
  const ctx = useContext(HackathonContext);
  if (!ctx) {
    throw new Error('useHackathonConfig must be used within a HackathonProvider');
  }
  return ctx;
};
