import { getHome, getServerStatus } from "./handlers.js";
import type { Route } from "./types.js";

const routes: Record<string, Route> = {
  home: {
    path: "/",
    GET: getHome,
    POST: getHome,
  },

  serverStatus: {
    path: "/svstats",
    GET: getServerStatus,
  },
};

export { routes };
