import { Car, Menu, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";
import logo from "figma:asset/b5618ef93696678e9e05a1d7e14e2b22cd7705eb.png";

interface HeaderProps {
  onNavigate?: (page: "home" | "about" | "fleet" | "prices") => void;
  currentPage?: string;
}

export function Header({ onNavigate, currentPage = "home" }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const handleAboutClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate("about");
      setMobileMenuOpen(false);
    }
  };

  const handleFleetClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate("fleet");
      setMobileMenuOpen(false);
    }
  };

  const handlePricesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate("prices");
      setMobileMenuOpen(false);
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate("home");
      setMobileMenuOpen(false);
      // Scroll to top of the page
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="bg-gradient-to-r from-slate-800 via-slate-900 to-gray-900 sticky top-0 z-50 backdrop-blur-sm shadow-md">
      <div className="mx-auto px-4 lg:px-8 xl:px-12">
        <div className="flex items-center justify-between h-16 md:h-20" style={{ direction: 'ltr' }}>
          {/* Logo */}
          <a href="#" onClick={handleLogoClick} className="flex items-center gap-3 group py-2">
            <img 
              src={logo} 
              alt="Jo Viaggio - Redefining Travel Across JO" 
              className="h-24 md:h-28 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#about"
              onClick={handleAboutClick}
              className="text-white/90 hover:text-white transition-colors relative group"
            >
              {t.header.aboutUs}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
            <a
              href="#fleet"
              onClick={handleFleetClick}
              className="text-white/90 hover:text-white transition-colors relative group"
            >
              {t.header.ourFleet}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
            <a
              href="#prices"
              onClick={handlePricesClick}
              className="text-white/90 hover:text-white transition-colors relative group"
            >
              {t.header.prices}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
            <LanguageSelector />
            <a
              href="#contact"
              className="bg-white text-pink-600 px-5 py-2 rounded-full hover:bg-pink-50 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              {t.contact.title}
            </a>
          </nav>

          {/* Mobile Menu Button and Language Selector */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageSelector />
            <button
              className="text-white bg-white/10 p-2 rounded-lg hover:bg-white/20 transition-all"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden absolute top-full left-0 right-0 bg-white shadow-2xl rounded-b-2xl overflow-hidden animate-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col p-4 gap-2">
              <a
                href="#about"
                onClick={handleAboutClick}
                className="text-gray-700 hover:text-pink-600 hover:bg-pink-50 transition-all py-3 px-4 rounded-xl flex items-center justify-between group"
              >
                <span>{t.header.aboutUs}</span>
                <span className="text-pink-600 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </a>
              <a
                href="#fleet"
                onClick={handleFleetClick}
                className="text-gray-700 hover:text-pink-600 hover:bg-pink-50 transition-all py-3 px-4 rounded-xl flex items-center justify-between group"
              >
                <span>{t.header.ourFleet}</span>
                <span className="text-pink-600 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </a>
              <a
                href="#prices"
                onClick={handlePricesClick}
                className="text-gray-700 hover:text-pink-600 hover:bg-pink-50 transition-all py-3 px-4 rounded-xl flex items-center justify-between group"
              >
                <span>{t.header.prices}</span>
                <span className="text-pink-600 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </a>
              <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-2"></div>
              <a
                href="#contact"
                className="bg-gradient-to-r from-orange-500 to-pink-600 text-white px-5 py-3 rounded-xl hover:from-orange-600 hover:to-pink-700 transition-all text-center shadow-lg shadow-pink-600/30"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.contact.title}
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}