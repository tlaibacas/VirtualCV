import { HOST } from "../config/env.js";

const methods = ["GET", "POST", "PUT", "DELETE"] as const;

const corsHeaders = {
  "Access-Control-Allow-Origin": HOST,
  "Access-Control-Allow-Methods": methods.join(", "),
  "Access-Control-Allow-Headers": "Content-Type",
};

export { methods, corsHeaders };
