import type { IncomingMessage, ServerResponse } from "node:http";
import { GET } from "../config/handlers/methods.js";
import get from "./get.js";
export function routes(req: IncomingMessage, res: ServerResponse) {
  switch (req.method) {
    case GET:
      get(req, res);
      break;
  }
}
export { get };
