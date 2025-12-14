import { Globe, DollarSign } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useCurrency, Currency } from "../contexts/CurrencyContext";
import { Language } from "../translations/translations";

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();
  const { currency, setCurrency } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'ar', name: 'العربية', flag: '🇯🇴' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  ];

  const currencies: { code: Currency; name: string; symbol: string }[] = [
    { code: 'JOD', name: 'Jordanian Dinar', symbol: 'JOD' },
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
  ];

  const currentLang = languages.find(lang => lang.code === language);
  const currentCurrency = currencies.find(curr => curr.code === currency);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white"
        aria-label="Select language and currency"
      >
        <Globe className="w-5 h-5" />
        <span className="text-sm">{currentLang?.flag}</span>
        <span className="text-sm mx-1">|</span>
        <DollarSign className="w-4 h-4" />
        <span className="text-sm">{currentCurrency?.symbol}</span>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 py-2 min-w-[200px] z-50">
          {/* Language Section */}
          <div className="px-3 py-2 border-b border-gray-200">
            <p className="text-xs text-gray-500 mb-2">Language</p>
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                }}
                className={`w-full px-3 py-2 text-left hover:bg-orange-50 transition-colors flex items-center gap-3 rounded-md ${
                  language === lang.code ? 'bg-orange-50 text-orange-600' : 'text-gray-700'
                }`}
              >
                <span className="text-lg">{lang.flag}</span>
                <span className="text-sm">{lang.name}</span>
              </button>
            ))}
          </div>

          {/* Currency Section */}
          <div className="px-3 py-2 border-b border-gray-200">
            <p className="text-xs text-gray-500 mb-2">Currency</p>
            {currencies.map((curr) => (
              <button
                key={curr.code}
                onClick={() => {
                  setCurrency(curr.code);
                }}
                className={`w-full px-3 py-2 text-left hover:bg-orange-50 transition-colors flex items-center gap-3 rounded-md ${
                  currency === curr.code ? 'bg-orange-50 text-orange-600' : 'text-gray-700'
                }`}
              >
                <span className="text-lg">{curr.symbol}</span>
                <span className="text-sm">{curr.name}</span>
              </button>
            ))}
          </div>

          {/* Confirm Button */}
          <div className="px-3 py-2">
            <button
              onClick={() => setIsOpen(false)}
              className="w-full bg-gradient-to-r from-orange-500 to-pink-600 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-pink-700 transition-all shadow-sm hover:shadow-md text-sm"
            >
              {t.common.confirm}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}