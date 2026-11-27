import type { ServerResponse } from "node:http";

export function response(
  res: ServerResponse,
  status: number,
  data?: string,
): void {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
  });

  res.end(JSON.stringify(data));
}
