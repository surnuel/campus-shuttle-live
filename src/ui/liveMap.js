// CS-103: Interactive Live Map Marker Interpolation
export function computeMarkerState(ping, nowMs = Date.now()) {
  const ageSec = Math.round((nowMs - ping.timestampMs) / 1000);
  return { shuttleId: ping.shuttleId, lat: ping.lat, lng: ping.lng, stale: ageSec > 15, label: ageSec > 15 ? `Last signal ${ageSec}s ago` : 'LIVE' };
}
