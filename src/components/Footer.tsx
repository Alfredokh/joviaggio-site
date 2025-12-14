import { useLanguage } from "../contexts/LanguageContext";

interface FooterProps {
  onNavigate: (page: "home" | "about" | "fleet" | "prices") => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  const handleNavigation = (page: "home" | "about" | "fleet" | "prices") => {
    onNavigate(page);
    // Scroll to top of the page
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gradient-to-r from-slate-800 via-slate-900 to-gray-900 text-white py-8">
      <div className="mx-auto px-4 lg:px-8 xl:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-white/80 text-sm">
              © {new Date().getFullYear()} Jo Viaggio. {t.footer?.rights || "All rights reserved."}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => handleNavigation("home")}
              className="text-white/80 hover:text-white transition-colors text-sm"
            >
              {t.footer?.home || "Home"}
            </button>
            <button
              onClick={() => handleNavigation("about")}
              className="text-white/80 hover:text-white transition-colors text-sm"
            >
              {t.header.aboutUs}
            </button>
            <button
              onClick={() => handleNavigation("fleet")}
              className="text-white/80 hover:text-white transition-colors text-sm"
            >
              {t.header.ourFleet}
            </button>
            <button
              onClick={() => handleNavigation("prices")}
              className="text-white/80 hover:text-white transition-colors text-sm"
            >
              {t.header.prices}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}