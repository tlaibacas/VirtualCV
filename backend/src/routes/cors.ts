const methods = ["GET", "POST", "PUT", "DELETE"] as const;

const allowedOrigins = [
  "http://localhost:3000",
  "https://myopencv.netlify.app",
];

function getCorsHeaders(origin?: string) {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": methods.join(", "),
    "Access-Control-Allow-Headers": "Content-Type",
  };

  if (origin && allowedOrigins.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }

  return headers;
}

export { methods, getCorsHeaders };
