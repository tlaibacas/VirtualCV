import type { IncomingMessage, ServerResponse } from "node:http";
import { response } from "../config/handlers/response.js";
import { routes } from "./index.js";
import type { HttpMethod, Route } from "./types.js";

type ValidationResult = {
  status: true;
  route: Route;
  param?: string;
};

function validateRoute(
  pathname: string,
  method: HttpMethod,
  res: ServerResponse,
): ValidationResult | undefined {
  const pathPart = pathname.split("/");
  const path = pathPart[1];
  const param = pathPart[2];

  const route = Object.values(routes).find((route) => {
    if (!param) return route.path === pathname;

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

  if (!(method in route)) {
    response(res, 405, "Method not allowed");
    return;
  }

  return {
    status: true,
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

export default function router(
  req: IncomingMessage,
  res: ServerResponse,
): void {
  const pathname = new URL(req.url!, `http://${req.headers.host}`).pathname;

  const method = req.method;

  if (!method) {
    return response(res, 400, "Invalid method");
  }

  const methods: HttpMethod[] = ["GET", "POST", "PUT", "DELETE"];

  if (!methods.includes(method as HttpMethod)) {
    return response(res, 405, "Method not allowed");
  }

  const validated = validateRoute(pathname, method as HttpMethod, res);

  if (!validated) return;

  handler(validated.route, method as HttpMethod, req, res, validated.param);
}
