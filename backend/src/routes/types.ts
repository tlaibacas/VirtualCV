import type { IncomingMessage, ServerResponse } from "node:http";
import type { methods } from "./cors.js";

type HttpMethod = (typeof methods)[number];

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
export type { HttpMethod, Route, ValidationResult };
