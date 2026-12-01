import { getHome, getServerStatus } from "./handlers.js";
import type { Route } from "./types.js";
import { PREFIX } from "../config/env.js";

const routes: Record<string, Route> = {
  home: {
    path: `${PREFIX}/`,
    GET: getHome,
    POST: getHome,
  },

  serverStatus: {
    path: `${PREFIX}/server-status`,
    GET: getServerStatus,
  },
};

export { routes };
