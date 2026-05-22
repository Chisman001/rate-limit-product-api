import express from "express";
import { processRequest } from "../services/rateLimiter";
import { rateLimitStore } from "../store/memory";

const router = express.Router();

router.post("/request", (req, res) => {
  const { user_id, payload } = req.body;

  // Validation
  if (
    !user_id ||
    typeof user_id !== "string" ||
    user_id.trim() === ""
  ) {
    return res.status(400).json({
      error: "user_id is required",
    });
  }

  if (payload === undefined) {
    return res.status(400).json({
      error: "payload is required",
    });
  }

  const result = processRequest(user_id);

  // Rate limited
  if (!result.allowed) {
    return res.status(429).json({
      error:
        "Rate limit exceeded. Maximum 5 requests per minute.",
    });
  }

  // Accepted
  return res.status(201).json({
    message: "Request accepted",
  });
});

router.get("/stats", (req, res) => {
  const stats: Record<string, any> = {};

  for (const [userId, data] of rateLimitStore.entries()) {
    stats[userId] = {
      accepted_in_current_window:
        data.acceptedTimestamps.length,
      rejected_total: data.rejectedCount,
    };
  }

  return res.json({
    users: stats,
  });
});

export default router;