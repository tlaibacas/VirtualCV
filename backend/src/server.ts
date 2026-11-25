import { createServer } from "node:http";
import { PORT } from "./config/env.js";
import router from "./routes/handler.js";

const server = createServer(router);

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
