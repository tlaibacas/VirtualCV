import { getHome, getServerStatus } from "./handlers.js";

const routes = {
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
