import type { IncomingMessage, ServerResponse } from "node:http";
import { response } from "./response.js";
import type { HttpMethod } from "./types.js";

function getHome(req: IncomingMessage, res: ServerResponse) {
  response(res, 200, "Server is running here");
}

function getServerStatus(req: IncomingMessage, res: ServerResponse) {
  response(res, 200, "Server is running there");
}

const methods: HttpMethod[] = ["GET", "POST", "PUT", "DELETE"];

export { getHome, getServerStatus, methods };
