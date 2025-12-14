import { Users, Luggage, Shield, Star } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { fleetImages, brandAssets } from "../assets/images";

interface Vehicle {
  imageKey: string;
  popular?: boolean;
}

interface OurFleetProps {
  onSelectVehicle?: (vehicleName: string) => void;
}

export function OurFleet({ onSelectVehicle }: OurFleetProps) {
  const { t } = useLanguage();

  const vehicles: Vehicle[] = [
    {
      imageKey: "sedan",
      popular: true,
    },
    {
      imageKey: "van",
    },
    {
      imageKey: "miniBus",
    },
    {
      imageKey: "largeShuttle",
    },
    {
      imageKey: "coaster",
    },
  ];

  const getVehicleImage = (key: string) => {
    return fleetImages[key as keyof typeof fleetImages];
  };

  const getVehicleData = (key: string) => {
    const data: Record<string, any> = {
      sedan: t.fleet.sedan,
      van: t.fleet.van,
      miniBus: t.fleet.miniBus,
      largeShuttle: t.fleet.largeShuttle,
      coaster: t.fleet.coaster,
    };
    return data[key];
  };

  return (
    <div className="bg-gray-50">
      {/* Logo Section */}
      <div className="relative overflow-hidden bg-white py-[2%] md:py-[1.5%] lg:py-[1%] flex items-center justify-center">
        <div className="text-center w-full max-w-6xl mx-auto">
          <div className="flex justify-center">
            <div className="relative w-full max-w-[75%] md:max-w-[80%]">
              <img 
                src={brandAssets.logo} 
                alt="Jo Viaggio" 
                className="w-full h-auto object-contain animate-in fade-in zoom-in duration-700"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Our Fleet Header */}
      <div className="bg-white border-t-4 border-b-4 border-blue-600 py-4 md:py-6">
        <div className="max-w-6xl mx-auto px-2 text-center">
          <h1 className="text-gray-900 mb-2 text-3xl md:text-4xl lg:text-5xl">
            {t.fleet.title}
          </h1>
          <p className="text-gray-700 text-lg md:text-xl max-w-2xl mx-auto">
            {t.fleet.subtitle}
          </p>
        </div>
      </div>

    <section id="fleet" className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Vehicle Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              {/* Popular Badge */}
              {vehicle.popular && (
                <div className="relative">
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-3 py-1 rounded-full flex items-center gap-1 shadow-lg z-10 text-sm">
                    <Star className="w-3 h-3 fill-white" />
                    <span>Popular</span>
                  </div>
                </div>
              )}

              {/* Vehicle Image */}
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-6 overflow-hidden">
                <img
                  src={getVehicleImage(vehicle.imageKey)}
                  alt={getVehicleData(vehicle.imageKey).name}
                  className="w-full h-48 object-contain transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Vehicle Details */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-gray-900 mb-1 text-xl">
                      {getVehicleData(vehicle.imageKey).name}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {getVehicleData(vehicle.imageKey).desc}
                    </p>
                    <p className="text-blue-600 mt-2">
                      {getVehicleData(vehicle.imageKey).capacity}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-gray-700 mb-3">{t.fleet.features}</h4>
                  <div className="space-y-2">
                    {getVehicleData(vehicle.imageKey).features.map((feature: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => onSelectVehicle?.(getVehicleData(vehicle.imageKey).name)}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg"
                >
                  {t.fleet.bookVehicle}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
}