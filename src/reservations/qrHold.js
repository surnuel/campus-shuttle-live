// CS-107: Atomic Seat Hold & Signed QR Boarding Pass
import crypto from 'crypto';
export function issueQrPass(tripId, studentIndex, secret) {
  const payload = `${tripId}:${studentIndex}:${Date.now()}`;
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('hex').slice(0, 16);
  return { qrToken: `${payload}:${sig}`, expiresPostDepartureMin: 2 };
}
