import type { IncomingMessage, ServerResponse } from "node:http";
import { response } from "./response.js";
import { routes } from "./index.js";
import type { HttpMethod, Route, ValidationResult } from "./types.js";
import { getCorsHeaders } from "./cors.js";
import { HOST, PREFIX } from "../config/env.js";

export default function router(
  req: IncomingMessage,
  res: ServerResponse,
): void {
  Object.entries(getCorsHeaders(req.headers.origin)).forEach(([key, value]) => {
    res.setHeader(key, value);
  });

  if (req.method === "OPTIONS") {
    return response(res, 204);
  }

  if (!req.url) {
    return response(res, 400, "Invalid URL");
  }

  const pathname = new URL(req.url, HOST).pathname;
  const method = req.method;

  if (!method) {
    return response(res, 400, "Invalid method");
  }

  if (!pathname.startsWith(`${PREFIX}/`) && pathname !== PREFIX) {
    return response(res, 404, "Invalid route");
  }

  const routePath = pathname.slice(PREFIX.length) || "/";
  const validated = validateRoute(routePath, method as HttpMethod, res);

  if (!validated) return;

  handler(validated.route, method as HttpMethod, req, res, validated.param);
}

function validateRoute(
  pathname: string,
  method: HttpMethod,
  res: ServerResponse,
): ValidationResult | undefined {
  const pathParts = pathname.split("/");
  const path = pathParts[1];
  const param = pathParts[2];

  const route = Object.values(routes).find((route) => {
    if (param === undefined) return route.path === pathname;

    if (pathParts.length !== 3 || !param) return false;

    const routeParts = route.path.split("/");

    return (
      routeParts.length === 3 &&
      routeParts[1] === path &&
      routeParts[2] === ":id"
    );
  });

  if (!route) {
    response(res, 404, "Invalid route");
    return;
  }

  if (typeof route[method] !== "function") {
    response(res, 405, "Method not allowed");
    return;
  }

  return {
    route,
    ...(param ? { param } : {}),
  };
}

function handler(
  route: Route,
  method: HttpMethod,
  req: IncomingMessage,
  res: ServerResponse,
  param?: string,
): void {
  const handle = route[method];

  if (handle) {
    handle(req, res, param);
  }
}
