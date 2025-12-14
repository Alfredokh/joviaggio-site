import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchFXRates } from '../firebase/services';

export type Currency = 'JOD' | 'USD' | 'EUR';

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  convertPrice: (amountInJOD: number) => number;
  formatPrice: (amountInJOD: number) => string;
  fxRates: { EUR: number; USD: number } | null;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(() => {
    const saved = localStorage.getItem('currency');
    return (saved as Currency) || 'JOD';
  });

  const [fxRates, setFxRates] = useState<{ EUR: number; USD: number } | null>(null);

  // Load FX rates from Firebase
  useEffect(() => {
    const loadFXRates = async () => {
      const rates = await fetchFXRates();
      if (rates) {
        // console.log('💱 FX Rates loaded:', rates);
        setFxRates(rates);
      }
    };
    loadFXRates();
  }, []);

  useEffect(() => {
    localStorage.setItem('currency', currency);
  }, [currency]);

  const setCurrency = (curr: Currency) => {
    setCurrencyState(curr);
  };

  const convertPrice = (amountInJOD: number): number => {
    if (currency === 'JOD') {
      return amountInJOD;
    }

    if (!fxRates) {
      console.warn('⚠️ FX rates not loaded yet, returning JOD amount');
      return amountInJOD;
    }

    if (currency === 'USD') {
      return amountInJOD * fxRates.USD;
    }

    if (currency === 'EUR') {
      return amountInJOD * fxRates.EUR;
    }

    return amountInJOD;
  };

  const formatPrice = (amountInJOD: number): string => {
    const converted = convertPrice(amountInJOD);
    
    const currencySymbols: Record<Currency, string> = {
      JOD: 'JOD',
      USD: '$',
      EUR: '€',
    };

    const symbol = currencySymbols[currency];
    
    // Format with 2 decimal places
    const formatted = converted.toFixed(2);

    // For USD and EUR, put symbol before number
    if (currency === 'USD' || currency === 'EUR') {
      return `${symbol}${formatted}`;
    }

    // For JOD, put symbol after number
    return `${formatted} ${symbol}`;
  };

  const value = {
    currency,
    setCurrency,
    convertPrice,
    formatPrice,
    fxRates,
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}
