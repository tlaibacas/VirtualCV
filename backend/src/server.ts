import { createServer } from "node:http";
import { HOST, PORT } from "./config/env.js";
import router from "./routes/router.js";

const server = createServer(router);

server.listen(PORT, () => {
  console.log(`Server running at ${HOST}:${PORT}`);
});
