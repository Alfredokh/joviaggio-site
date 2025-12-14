import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Plane, Clock, Shield, Star } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { heroSlides } from "../assets/images";
import jerashImage from "figma:asset/567509a66a9755e1e6f3f005cc3fc304ad937b1b.png";

interface Slide {
  image: string;
  icon: any;
  gradient: string;
}

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const { t } = useLanguage();

  const slides: Slide[] = [
    {
      image: heroSlides.petra,
      icon: Star,
      gradient: "from-black/30 via-black/20 to-transparent",
    },
    {
      image: jerashImage,
      icon: Star,
      gradient: "from-black/30 via-black/20 to-transparent",
    },
    {
      image: heroSlides.airport,
      icon: Plane,
      gradient: "from-black/30 via-black/20 to-transparent",
    },
    {
      image: heroSlides.deadSea,
      icon: Shield,
      gradient: "from-black/30 via-black/20 to-transparent",
    },
  ];

  // Helper to get slide text from translations
  const getSlideText = (index: number) => {
    switch(index) {
      case 0:
        return {
          title: t.hero.slide1Title,
          subtitle: t.hero.slide1Subtitle,
        };
      case 1:
        return {
          title: t.hero.slide2Title,
          subtitle: t.hero.slide2Subtitle,
        };
      case 2:
        return {
          title: t.hero.slide3Title,
          subtitle: t.hero.slide3Subtitle,
        };
      case 3:
        return {
          title: t.hero.slide4Title,
          subtitle: t.hero.slide4Subtitle,
        };
      default:
        return {
          title: "",
          subtitle: "",
        };
    }
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  return (
    <div 
      className="relative h-[380px] md:h-[500px] lg:h-[600px] overflow-hidden group"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Slides */}
      {slides.map((slide, index) => {
        const Icon = slide.icon;
        const slideText = getSlideText(index);
        return (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentSlide
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105"
            }`}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />

            {/* Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />

            {/* Content */}
            <div className="relative h-full max-w-6xl mx-auto px-4 flex items-center">
              <div className="text-white max-w-2xl">
                {/* Icon */}
                <div className="mb-4 inline-flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full shadow-lg">
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{slideText.subtitle}</span>
                </div>

                {/* Title */}
                <h1 className="text-white mb-4 text-3xl md:text-4xl lg:text-5xl leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  {slideText.title}
                </h1>
              </div>
            </div>
          </div>
        );
      })}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all opacity-0 group-hover:opacity-100 z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all opacity-0 group-hover:opacity-100 z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all ${
              index === currentSlide
                ? "w-8 bg-white"
                : "w-2 bg-white/50 hover:bg-white/70"
            } h-2 rounded-full`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      {isAutoPlaying && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <div
            className="h-full bg-white transition-all duration-[5000ms] ease-linear"
            style={{ width: currentSlide === 0 ? "0%" : "100%" }}
            key={currentSlide}
          />
        </div>
      )}
    </div>
  );
}