// CS-108: Deduplicated 5-Minute Arrival Alert Worker
export function shouldDispatchAlert(sentKeys, tripId, stopId, userId, etaMinutes) {
  const key = `${tripId}:${stopId}:${userId}`;
  if (etaMinutes <= 5.0 && !sentKeys.has(key)) {
    sentKeys.add(key);
    return { send: true, idempotencyKey: key };
  }
  return { send: false, idempotencyKey: key };
}
