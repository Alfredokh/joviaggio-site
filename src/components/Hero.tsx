import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <div className="relative h-[380px] md:h-[500px] w-full overflow-hidden">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1763219803479-7add65fe55dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB0cmFuc3BvcnRhdGlvbiUyMGNhcnxlbnwxfHx8fDE3NjM5NzI4NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Luxury transportation service"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center px-2 md:px-4">
        <h1 className="text-white text-center mb-2 md:mb-4 text-[28px] md:text-[48px]">
          Premium Transportation Services
        </h1>
        <p className="text-white/90 text-center max-w-2xl text-sm md:text-base px-2">
          Experience comfort and reliability with our professional transportation solutions
        </p>
      </div>
    </div>
  );
}