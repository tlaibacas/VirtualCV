import type { IncomingMessage, ServerResponse } from "node:http";
import { response } from "../config/handlers/response.js";
import { routes } from "./index.js";

function getHome(req: IncomingMessage, res: ServerResponse) {
  response(res, 200, "Server is running here");
}

function getServerStatus(req: IncomingMessage, res: ServerResponse) {
  response(res, 200, "Server is running there");
}

export default function router(
  req: IncomingMessage,
  res: ServerResponse,
): void {
  const pathname = new URL(req.url!, `http://${req.headers.host}`).pathname;
  const method = req.method;

  if (!method) {
    return response(res, 400, "Method required");
  }

  const path = Object.values(routes).find((route) => route.path === pathname);

  if (!path) {
    return response(res, 404, "Route not found");
  }

  const handler = path[method as Exclude<keyof typeof path, "path">];

  if (!handler) {
    return response(res, 405, "Method not allowed");
  }

  handler(req, res);
}

export { getHome, getServerStatus };
