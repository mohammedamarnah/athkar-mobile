import React, { createContext, useContext, useEffect, useState } from 'react';
import athkarData from '../resources/athkar.json';
import athkarNightData from '../resources/athkar_night.json';
import athkarNightTashkeelData from '../resources/athkar_night_tashkeel.json';
import athkarTashkeelData from '../resources/athkar_tashkeel.json';

export interface AthkarItem {
  header: string;
  body: string;
  subtitle: string;
  footer: string;
  count: string;
}

interface ResourcesContextType {
  athkar: AthkarItem[];
  athkarNight: AthkarItem[];
  athkarTashkeel: AthkarItem[];
  athkarNightTashkeel: AthkarItem[];
  isLoading: boolean;
}

const ResourcesContext = createContext<ResourcesContextType | undefined>(undefined);

export function ResourcesProvider({ children }: { children: React.ReactNode }) {
  const [resources, setResources] = useState<ResourcesContextType>({
    athkar: [],
    athkarNight: [],
    athkarTashkeel: [],
    athkarNightTashkeel: [],
    isLoading: true,
  });

  useEffect(() => {
    // Load all JSON files on app startup
    try {
      setResources({
        athkar: athkarData as AthkarItem[],
        athkarNight: athkarNightData as AthkarItem[],
        athkarTashkeel: athkarTashkeelData as AthkarItem[],
        athkarNightTashkeel: athkarNightTashkeelData as AthkarItem[],
        isLoading: false,
      });
    } catch (error) {
      console.error('Error loading resources:', error);
      setResources((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  return (
    <ResourcesContext.Provider value={resources}>
      {children}
    </ResourcesContext.Provider>
  );
}

export function useResources() {
  const context = useContext(ResourcesContext);
  if (context === undefined) {
    throw new Error('useResources must be used within a ResourcesProvider');
  }
  return context;
}

