import { ALLOWED_ORIGIN } from "../config/env.js";

const methods = ["GET", "POST", "PUT", "DELETE"] as const;

function getCorsHeaders(origin?: string) {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": methods.join(", "),
    "Access-Control-Allow-Headers": "Content-Type",
  };

  if (origin === ALLOWED_ORIGIN) {
    headers["Access-Control-Allow-Origin"] = ALLOWED_ORIGIN;
  }

  return headers;
}

export { methods, getCorsHeaders };
