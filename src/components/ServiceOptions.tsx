import { Plane, Users } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

interface ServiceOptionsProps {
  onSelectAirportTransfer?: () => void;
  onSelectCustomPlan?: () => void;
}

export function ServiceOptions({ onSelectAirportTransfer, onSelectCustomPlan }: ServiceOptionsProps) {
  const { t } = useLanguage();
  
  return (
    <div className="max-w-md md:max-w-6xl mx-auto px-4 py-4 md:py-16">
      <div className="grid md:grid-cols-2 gap-3 md:gap-8">
        <ServiceCard
          icon={<Plane className="w-8 h-8 md:w-12 md:h-12" />}
          title={t.services.airportTitle}
          description={t.services.airportDesc}
          onClick={onSelectAirportTransfer}
        />
        <ServiceCard
          icon={<Users className="w-8 h-8 md:w-12 md:h-12" />}
          title={t.services.customTitle}
          description={t.services.customDesc}
          onClick={onSelectCustomPlan}
        />
      </div>
    </div>
  );
}

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link?: string;
  onClick?: () => void;
}

function ServiceCard({ icon, title, description, link, onClick }: ServiceCardProps) {
  const { t } = useLanguage();
  
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <a
      href={link || "#"}
      onClick={handleClick}
      className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-4 md:p-8 flex flex-col items-center text-center cursor-pointer border border-gray-100 hover:border-orange-200"
    >
      <div className="text-orange-500 mb-2 md:mb-6 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h2 className="mb-1 md:mb-4 text-gray-900 text-[18px] md:text-[32px]">{title}</h2>
      <p className="text-gray-600 leading-snug text-[13px] md:text-base line-clamp-2">{description}</p>
      <div className="mt-2 md:mt-6 text-orange-500 group-hover:translate-x-2 transition-transform duration-300 text-[13px] md:text-base">
        {t.services.learnMore} →
      </div>
    </a>
  );
}