// CS-102: Campus Route & Stop Directory API
export const ACTIVE_ROUTES = [
  { id: 'R1', name: 'Main Gate <-> Applied Science <-> Engineering Block', accessible: true, stops: 8 },
  { id: 'R2', name: 'Hostel Complex <-> Library <-> Computer Science Dept', accessible: true, stops: 6 }
];
export function listActiveRoutes(isHoliday = false) {
  return isHoliday ? [] : ACTIVE_ROUTES;
}
