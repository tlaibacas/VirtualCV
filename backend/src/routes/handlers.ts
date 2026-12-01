import type { IncomingMessage, ServerResponse } from "node:http";
import { response } from "./response.js";

function getHome(req: IncomingMessage, res: ServerResponse) {
  response(res, 200, "Server is running");
  console.log("Server is running");
}

function getServerStatus(req: IncomingMessage, res: ServerResponse) {
  console.log("ping");
  response(res, 200, "Server is running and available");
}

export { getHome, getServerStatus };
