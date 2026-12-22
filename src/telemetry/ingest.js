// CS-104: Driver GPS Telemetry Ingestion & Velocity Sanity Check
export function validateGpsPing(prev, curr) {
  if (prev && curr.speedKmh > 120) {
    return { valid: false, status: 422, reason: 'Anomalous GPS jump > 120 km/h' };
  }
  return { valid: true, status: 202, channel: `route:${curr.routeId}` };
}
