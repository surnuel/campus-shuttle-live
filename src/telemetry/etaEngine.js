// CS-109 (WIP): Predictive Traffic-Adjusted ETA Engine
export function estimateArrivalSeconds(distanceMeters, rollingSpeedMps, rushHourMultiplier = 1.0) {
  const blendedSpeed = Math.max(1.5, (0.7 * rollingSpeedMps) + (0.3 * rollingSpeedMps / rushHourMultiplier));
  return Math.round(distanceMeters / blendedSpeed);
}
