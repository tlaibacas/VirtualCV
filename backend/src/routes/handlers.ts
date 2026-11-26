import type { IncomingMessage, ServerResponse } from "node:http";
import { response } from "../config/handlers/response.js";

export function getHome(req: IncomingMessage, res: ServerResponse) {
  response(res, 200, "Server is running here");
}

export function getServerStatus(req: IncomingMessage, res: ServerResponse) {
  response(res, 200, "Server is running there");
}
