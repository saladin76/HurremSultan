'use client'
import React, { createContext, useContext } from 'react';
import useCurrencyConverter from '@/hooks/useCurrencyConverter';

const CurrencyContext = createContext<any>(null);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const currencyConverter = useCurrencyConverter();

  return (
    <CurrencyContext.Provider value={currencyConverter}>
      {children}
    </CurrencyContext.Provider>
  );
};

/** The same, or null outside a provider (the shell renders on error pages too). */
export const useOptionalCurrency = (): { exchangeRates: Record<string, number> | null } | null => useContext(CurrencyContext);

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}; 