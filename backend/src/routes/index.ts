import { getHome, getServerStatus } from "./handler.js";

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
