// CS-105: Rider Favorite Stop Bookmarks (Max 5)
export function pinFavoriteStop(existingPins, stopId) {
  if (existingPins.includes(stopId)) return existingPins;
  if (existingPins.length >= 5) throw new Error('Maximum of 5 favorite stops reached');
  return [stopId, ...existingPins];
}
