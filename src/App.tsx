import { HeroSlider } from "./components/HeroSlider";
import { ServiceOptions } from "./components/ServiceOptions";
import { Header } from "./components/Header";
import { ContactUs } from "./components/ContactUs";
import { OurFleet } from "./components/OurFleet";
import { AboutUs } from "./components/AboutUs";
import { VehicleBookingOptions } from "./components/VehicleBookingOptions";
import { AirportTransferBooking } from "./components/AirportTransferBooking";
import { CustomPlanBooking, CustomPlanData } from "./components/CustomPlanBooking";
import { CustomPlanConfirmation } from "./components/CustomPlanConfirmation";
import { CustomPlanSuccess } from "./components/CustomPlanSuccess";
import { BookingConfirmation } from "./components/BookingConfirmation";
import { BookingSuccess } from "./components/BookingSuccess";
import { Prices } from "./components/Prices";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";
import { CurrencyProvider } from "./contexts/CurrencyContext";
import { Footer } from "./components/Footer";
import { useState } from "react";

export default function App() {
  return (
    <LanguageProvider>
      <CurrencyProvider>
        <AppContent />
      </CurrencyProvider>
    </LanguageProvider>
  );
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState<"home" | "about" | "fleet" | "prices" | "service-options" | "vehicle-booking-options" | "airport-transfer" | "custom-plan" | "custom-plan-confirmation" | "custom-plan-success" | "booking-confirmation" | "booking-success">("home");
  const [bookingData, setBookingData] = useState<any>(null);
  const [customPlanData, setCustomPlanData] = useState<CustomPlanData | null>(null);
  const [clientEmail, setClientEmail] = useState<string>("");
  const [selectedVehicle, setSelectedVehicle] = useState<string>("");
  const { t } = useLanguage();

  if (currentPage === "about") {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onNavigate={(page) => setCurrentPage(page)} currentPage={currentPage} />
        <AboutUs 
          onBookNow={() => setCurrentPage("service-options")}
          onContactUs={() => {
            setCurrentPage("home");
            setTimeout(() => {
              const contactSection = document.getElementById("contact");
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
              }
            }, 100);
          }}
        />
        <ContactUs />
        <Footer onNavigate={(page) => setCurrentPage(page)} />
      </div>
    );
  }

  if (currentPage === "fleet") {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onNavigate={(page) => setCurrentPage(page)} currentPage={currentPage} />
        <OurFleet 
          onSelectVehicle={(vehicleName) => {
            setSelectedVehicle(vehicleName);
            setCurrentPage("vehicle-booking-options");
          }}
        />
        <ContactUs />
        <Footer onNavigate={(page) => setCurrentPage(page)} />
      </div>
    );
  }

  if (currentPage === "prices") {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onNavigate={(page) => setCurrentPage(page)} currentPage={currentPage} />
        <Prices 
          onContactUs={() => {
            setCurrentPage("home");
            setTimeout(() => {
              const contactSection = document.getElementById("contact");
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
              }
            }, 100);
          }}
        />
        <Footer onNavigate={(page) => setCurrentPage(page)} />
      </div>
    );
  }

  if (currentPage === "vehicle-booking-options") {
    return (
      <VehicleBookingOptions
        vehicleName={selectedVehicle}
        onBack={() => setCurrentPage("fleet")}
        onSelectAirportTransfer={() => setCurrentPage("airport-transfer")}
        onSelectCustomPlan={() => setCurrentPage("custom-plan")}
      />
    );
  }

  if (currentPage === "service-options") {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onNavigate={(page) => setCurrentPage(page)} currentPage={currentPage} />
        <div className="py-16">
          <div className="max-w-6xl mx-auto px-4 mb-8">
            <h1 className="text-gray-900 text-center text-3xl md:text-4xl mb-2">{t.services.chooseService}</h1>
            <p className="text-gray-600 text-center">{t.services.selectService}</p>
          </div>
          <ServiceOptions 
            onSelectAirportTransfer={() => {
              setSelectedVehicle("");
              setCurrentPage("airport-transfer");
            }}
            onSelectCustomPlan={() => {
              setSelectedVehicle("");
              setCurrentPage("custom-plan");
            }}
          />
        </div>
        <ContactUs />
      </div>
    );
  }

  if (currentPage === "custom-plan") {
    return (
      <CustomPlanBooking
        vehicleName={selectedVehicle}
        onBack={() => {
          if (selectedVehicle) {
            setCurrentPage("vehicle-booking-options");
          } else {
            setCurrentPage("service-options");
          }
        }}
        onContinue={(data) => {
          setCustomPlanData(data);
          setCurrentPage("custom-plan-confirmation");
        }}
        onNavigateHome={() => setCurrentPage("home")}
      />
    );
  }

  if (currentPage === "custom-plan-confirmation" && customPlanData) {
    return (
      <CustomPlanConfirmation 
        planData={customPlanData}
        onBack={() => setCurrentPage("custom-plan")}
        onComplete={(email: string) => {
          setClientEmail(email);
          setCurrentPage("custom-plan-success");
        }}
      />
    );
  }

  if (currentPage === "custom-plan-success") {
    return (
      <CustomPlanSuccess
        email={clientEmail}
        onBackToHome={() => {
          setCurrentPage("home");
          setSelectedVehicle("");
        }}
      />
    );
  }

  if (currentPage === "airport-transfer") {
    return (
      <AirportTransferBooking 
        onBack={() => {
          if (selectedVehicle) {
            setCurrentPage("vehicle-booking-options");
          } else {
            setCurrentPage("home");
          }
        }}
        onContinue={(data) => {
          setBookingData(data);
          setCurrentPage("booking-confirmation");
        }}
        onNavigateHome={() => setCurrentPage("home")}
        preSelectedVehicle={selectedVehicle || undefined}
      />
    );
  }

  if (currentPage === "booking-confirmation" && bookingData) {
    return (
      <BookingConfirmation 
        bookingData={bookingData}
        onBack={() => setCurrentPage("airport-transfer")}
        onComplete={(email: string) => {
          setClientEmail(email);
          setCurrentPage("booking-success");
        }}
        onNavigateHome={() => setCurrentPage("home")}
      />
    );
  }

  if (currentPage === "booking-success") {
    return (
      <BookingSuccess
        email={clientEmail}
        onBackToHome={() => {
          setCurrentPage("home");
          setSelectedVehicle("");
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNavigate={(page) => setCurrentPage(page)} currentPage={currentPage} />
      
      <HeroSlider />
      <ServiceOptions 
        onSelectAirportTransfer={() => {
          setSelectedVehicle("");
          setCurrentPage("airport-transfer");
        }}
        onSelectCustomPlan={() => {
          setSelectedVehicle("");
          setCurrentPage("custom-plan");
        }}
      />
      <ContactUs />
      <Footer onNavigate={(page) => setCurrentPage(page)} />
    </div>
  );
}
