const message = "not set in .env";

if (!process.env.PORT) {
  throw new Error(`PORT ${message}`);
}

export const PORT = Number(process.env.PORT);
