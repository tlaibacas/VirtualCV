import type { IncomingMessage, ServerResponse } from "node:http";

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

type RouteHandler = (
  req: IncomingMessage,
  res: ServerResponse,
  param?: string,
) => void;

export type Route = {
  path: string;
  GET?: RouteHandler;
  POST?: RouteHandler;
  PUT?: RouteHandler;
  DELETE?: RouteHandler;
};
