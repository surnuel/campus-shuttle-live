// CS-106: Accessible Shuttle Occupancy Badge
export function getOccupancyBadge(seated, capacity) {
  const ratio = seated / capacity;
  if (ratio >= 0.95) return { color: 'RED', text: 'FULL', bookingEnabled: false };
  if (ratio >= 0.60) return { color: 'AMBER', text: `${capacity - seated} seats left (Filling Fast)`, bookingEnabled: true };
  return { color: 'GREEN', text: `${capacity - seated} seats available`, bookingEnabled: true };
}
