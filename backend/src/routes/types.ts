import type { IncomingMessage, ServerResponse } from "node:http";

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

type RouteHandler = (
  req: IncomingMessage,
  res: ServerResponse,
  param?: string,
) => void;

type Route = {
  path: string;
  GET?: RouteHandler;
  POST?: RouteHandler;
  PUT?: RouteHandler;
  DELETE?: RouteHandler;
};

type ValidationResult = {
  route: Route;
  param?: string;
};
export type { HttpMethod, RouteHandler, Route, ValidationResult };
