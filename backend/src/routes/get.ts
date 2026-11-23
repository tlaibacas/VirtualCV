import type { IncomingMessage, ServerResponse } from "node:http";
import { GET } from "../config/handlers/methods.js";
import { home, svStats, noRoute } from "../config/handlers/routes.js";
import { sendJson } from "../config/handlers/sendJson.js";
import { err, msg, stat } from "../config/handlers/contents.js";

export default function get(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== GET) return;

  switch (req.url) {
    case home:
      sendJson(
        res,
        200,
        JSON.stringify({
          [msg]: "Hello world!",
        }),
      );
      break;
    case svStats:
      sendJson(
        res,
        200,
        JSON.stringify({
          [stat]: true,
        }),
      );
      break;
    default:
      sendJson(
        res,
        404,
        JSON.stringify({
          [err]: noRoute,
        }),
      );
      break;
  }
}
