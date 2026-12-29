export const MIN_AUCTION_DURATION_MS = 60 * 60 * 1000;

export interface ScheduleValidationResult {
  valid: boolean;
  reason?: string;
}

/**
 * Validates a lot schedule against an explicit reference time without mutating inputs.
 */
export function validateAuctionSchedule(
  startsAt: Date,
  endsAt: Date,
  now: Date
): ScheduleValidationResult {
  const start = startsAt.getTime();
  const end = endsAt.getTime();
  const reference = now.getTime();

  if (![start, end, reference].every(Number.isFinite)) {
    return { valid: false, reason: "Invalid auction date." };
  }
  if (start < reference) {
    return { valid: false, reason: "Auction start cannot be in the past." };
  }
  if (end <= start) {
    return { valid: false, reason: "Auction end must be after its start." };
  }
  if (end - start < MIN_AUCTION_DURATION_MS) {
    return { valid: false, reason: "Auction must last at least one hour." };
  }
  return { valid: true };
}
