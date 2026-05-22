import { rateLimitStore } from "../store/memory";
import { UserRateData } from "../types";

const MAX_REQUESTS = 5;
const WINDOW_SIZE_MS = 60 * 1000;

export function processRequest(userId: string) {
  const now = Date.now();

  let userData: UserRateData =
    rateLimitStore.get(userId) || {
      acceptedTimestamps: [],
      rejectedCount: 0,
    };

  // Remove timestamps older than 1 minute
  userData.acceptedTimestamps =
    userData.acceptedTimestamps.filter(
      (timestamp) => now - timestamp < WINDOW_SIZE_MS
    );

  // Reject if limit exceeded
  if (userData.acceptedTimestamps.length >= MAX_REQUESTS) {
    userData.rejectedCount += 1;

    rateLimitStore.set(userId, userData);

    return {
      allowed: false,
    };
  }

  // Accept request
  userData.acceptedTimestamps.push(now);

  rateLimitStore.set(userId, userData);

  return {
    allowed: true,
  };
}