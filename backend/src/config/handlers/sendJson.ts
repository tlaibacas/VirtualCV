import type { ServerResponse } from "node:http";
import { content, json, stringIt } from "./contents.js";
export function sendJson(
  res: ServerResponse,
  status: number,
  data: string,
): void {
  res.writeHead(status, {
    [content]: json,
  });

  res.end(stringIt(data));
}
