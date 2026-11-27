const message = "not set in .env";

if (!process.env.PORT) {
  throw new Error(`PORT ${message}`);
}

if (!process.env.HOST) {
  throw new Error(`HOST ${message}`);
}
const HOST = process.env.HOST;
const PORT = Number(process.env.PORT);

export { PORT, HOST };
