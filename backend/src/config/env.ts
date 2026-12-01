const message = "not set in .env";

if (!process.env.PORT) {
  throw new Error(`PORT ${message}`);
}

if (!process.env.HOST) {
  throw new Error(`HOST ${message}`);
}
if (!process.env.PREFIX) {
  throw new Error(`PREFIX ${message}`);
}

if (!process.env.ALLOWED_ORIGINS) {
  throw new Error(`ALLOWED_ORIGINS ${message}`);
}
const allowedOrigins = process.env.ALLOWED_ORIGINS.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const HOST = process.env.HOST;
const PORT = Number(process.env.PORT);
const PREFIX = process.env.PREFIX;

export { PORT, HOST, PREFIX, allowedOrigins };
