"use client";

import { createContext, useState, useContext, ReactNode } from 'react';

interface WaitlistContextType {
  isSubmittedSuccessfully: boolean;
  setIsSubmittedSuccessfully: (isSubmitted: boolean) => void;
}

const WaitlistContext = createContext<WaitlistContextType | undefined>(undefined);

export const WaitlistProvider = ({ children }: { children: ReactNode }) => {
  const [isSubmittedSuccessfully, setIsSubmittedSuccessfully] = useState(false);

  return (
    <WaitlistContext.Provider value={{ isSubmittedSuccessfully, setIsSubmittedSuccessfully }}>
      {children}
    </WaitlistContext.Provider>
  );
};

export const useWaitlist = () => {
  const context = useContext(WaitlistContext);
  if (context === undefined) {
    throw new Error('useWaitlist must be used within a WaitlistProvider');
  }
  return context;
};
