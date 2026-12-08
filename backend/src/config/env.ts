if (!process.env.PORT) {
  throw new Error(`PORT not set in .env`);
}

if (!process.env.HOST) {
  throw new Error(`HOST not set in .env`);
}
if (!process.env.PREFIX) {
  throw new Error(`PREFIX not set in .env`);
}

if (!process.env.ALLOWED_ORIGIN) {
  throw new Error("ALLOWED_ORIGIN not set in .env");
}

const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN;

const HOST = process.env.HOST;
const PORT = Number(process.env.PORT);
const PREFIX = process.env.PREFIX;

export { PORT, HOST, PREFIX, ALLOWED_ORIGIN };
