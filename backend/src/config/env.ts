export const PORT: number = process.env.PORT
  ? Number(process.env.PORT)
  : (() => {
      throw new Error("PORT not set in .env");
    })();
