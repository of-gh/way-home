/**
 * Fare estimation utilities for WayHome
 * Based on Lagos ride-hailing pricing models
 */

// Lagos base coordinates (center of Lagos)
export const LAGOS_CENTER = {
  lat: 6.5244,
  lng: 3.3792,
};

// Fare calculation constants (Nigerian Naira)
export const FARE_CONSTANTS = {
  BASE_FARE: 500, // Base fare in ₦
  PER_KM_RATE: 350, // Per kilometer rate in ₦
  PER_MINUTE_RATE: 50, // Per minute rate in ₦ (for traffic)
  MINIMUM_FARE: 1500, // Minimum fare in ₦
  SURGE_MULTIPLIER: 1.5, // Surge pricing multiplier
} as const;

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
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}

/**
 * Estimate fare based on distance (and optionally duration)
 * @param distanceKm - Distance in kilometers
 * @param durationMinutes - Optional estimated duration in minutes
 * @param isSurge - Whether surge pricing applies
 * @returns Estimated fare in Naira (rounded to nearest 100)
 */
export function estimateFare(
  distanceKm: number,
  durationMinutes?: number,
  isSurge = false
): number {
  let fare = FARE_CONSTANTS.BASE_FARE + distanceKm * FARE_CONSTANTS.PER_KM_RATE;

  if (durationMinutes) {
    fare += durationMinutes * FARE_CONSTANTS.PER_MINUTE_RATE;
  }

  if (isSurge) {
    fare *= FARE_CONSTANTS.SURGE_MULTIPLIER;
  }

  // Apply minimum fare
  fare = Math.max(fare, FARE_CONSTANTS.MINIMUM_FARE);

  // Round to nearest 100
  return Math.round(fare / 100) * 100;
}

/**
 * Format fare as Nigerian Naira string
 */
export function formatFare(fare: number): string {
  return `₦${fare.toLocaleString()}`;
}

/**
 * Get fare estimate for a destination from Lagos center
 * This is a simplified version - in production you'd use actual routing
 */
export function getFareEstimateForDestination(
  destinationLat: number,
  destinationLng: number,
  isSurge = false
): { distanceKm: number; fare: number; formattedFare: string } {
  const distanceKm = calculateDistance(
    LAGOS_CENTER.lat,
    LAGOS_CENTER.lng,
    destinationLat,
    destinationLng
  );

  // Estimate duration: ~30 km/h average in Lagos traffic
  const estimatedDurationMinutes = (distanceKm / 30) * 60;

  const fare = estimateFare(distanceKm, estimatedDurationMinutes, isSurge);

  return {
    distanceKm: Math.round(distanceKm * 10) / 10,
    fare,
    formattedFare: formatFare(fare),
  };
}