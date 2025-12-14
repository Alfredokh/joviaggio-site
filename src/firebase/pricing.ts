import { CarDetails } from "./services";

/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in kilometers
 */
export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return distance;
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Calculate price based on distance and car details
 * Formula: (MilePrice - (Rounddown(km/multiplier) * 0.1)) * km
 * Apply min/max constraints
 */
export function calculatePrice(distanceKm: number, carDetails: CarDetails): number {
  const { MilePrice, multiplier, MinPrice, MaxPrice } = carDetails;

  // Calculate discount factor: Rounddown(km/multiplier) * 0.1
  const discountFactor = Math.floor(distanceKm / multiplier) * 0.1;

  // Calculate adjusted price per km: MilePrice - discountFactor
  const pricePerKm = MilePrice - discountFactor;

  // Calculate total price: pricePerKm * distance
  let totalPrice = pricePerKm * distanceKm;

  // Apply min and max constraints
  if (totalPrice < MinPrice) {
    totalPrice = MinPrice;
  } else if (totalPrice > MaxPrice) {
    totalPrice = MaxPrice;
  }

  // console.log("💰 Price Calculation Details:");
  // console.log(`  Distance: ${distanceKm.toFixed(2)} km`);
  // console.log(`  MilePrice: $${MilePrice}`);
  // console.log(`  Multiplier: ${multiplier}`);
  // console.log(`  Discount Factor: ${discountFactor.toFixed(2)}`);
  // console.log(`  Price per km: $${pricePerKm.toFixed(2)}`);
  // console.log(`  Calculated Price: $${(pricePerKm * distanceKm).toFixed(2)}`);
  // console.log(`  Min Price: $${MinPrice}, Max Price: $${MaxPrice}`);
  // console.log(`  Final Price: $${totalPrice.toFixed(2)}`);

  return totalPrice;
}

export interface PriceCalculation {
  distance: number;
  basePrice: number;
  discountFactor: number;
  pricePerKm: number;
  calculatedPrice: number;
  finalPrice: number;
  appliedConstraint: 'min' | 'max' | 'none';
}

/**
 * Calculate price with detailed breakdown
 */
export function calculatePriceWithDetails(
  distanceKm: number,
  carDetails: CarDetails
): PriceCalculation {
  const { MilePrice, multiplier, MinPrice, MaxPrice } = carDetails;

  // Calculate discount factor: Rounddown(km/multiplier) * 0.1
  const discountFactor = Math.floor(distanceKm / multiplier) * 0.1;

  // Calculate adjusted price per km: MilePrice - discountFactor
  const pricePerKm = MilePrice - discountFactor;

  // Calculate total price: pricePerKm * distance
  const calculatedPrice = pricePerKm * distanceKm;

  let finalPrice = calculatedPrice;
  let appliedConstraint: 'min' | 'max' | 'none' = 'none';

  // Apply min and max constraints
  if (calculatedPrice < MinPrice) {
    finalPrice = MinPrice;
    appliedConstraint = 'min';
  } else if (calculatedPrice > MaxPrice) {
    finalPrice = MaxPrice;
    appliedConstraint = 'max';
  }

  return {
    distance: distanceKm,
    basePrice: MilePrice,
    discountFactor,
    pricePerKm,
    calculatedPrice,
    finalPrice,
    appliedConstraint
  };
}
