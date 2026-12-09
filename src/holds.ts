export type Seat = { heldBy?: string; heldUntil?: number; soldTo?: string };

/** A seat can be held if it is unsold and has no live hold by someone else. */
export function hold(seat: Seat, buyer: string, now: number, ttlMs = 120_000): Seat | null {
  if (seat.soldTo) return null;
  if (seat.heldBy && seat.heldBy !== buyer && (seat.heldUntil ?? 0) > now) return null;
  return { heldBy: buyer, heldUntil: now + ttlMs };
}
