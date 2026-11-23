import { createServer } from "node:http";
import { PORT } from "./config/env.js";
import { routes } from "./routes/index.js";

const server = createServer(routes);

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
