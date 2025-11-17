import React, { createContext, useContext, useState } from 'react';

interface TashkeelContextType {
  tashkeelOn: boolean;
  toggleTashkeel: () => void;
  setTashkeel: (tashkeel: boolean) => void;
}

const TashkeelContext = createContext<TashkeelContextType | undefined>(undefined);

export function TashkeelProvider({ children }: { children: React.ReactNode }) {
  const [tashkeelOn, setTashkeelOn] = useState<boolean>(true);

  const toggleTashkeel = () => {
    setTashkeelOn(!tashkeelOn);
  };

  const setTashkeel = (tashkeel: boolean) => {
    setTashkeelOn(tashkeel);
  };

  return (
    <TashkeelContext.Provider
      value={{
        tashkeelOn,
        toggleTashkeel,
        setTashkeel,
      }}
    >
      {children}
    </TashkeelContext.Provider>
  );
}

export function useTashkeel() {
  const context = useContext(TashkeelContext);
  if (context === undefined) {
    throw new Error('useTashkeel must be used within a TashkeelProvider');
  }
  return context;
}

