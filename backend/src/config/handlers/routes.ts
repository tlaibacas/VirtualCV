const routes = {
  home: "/",
  serverStatus: "/svstats",
} as const;
const noRoute: string = "Route not found";
const home = routes.home;
const svStats = routes.serverStatus;

export { home, noRoute, svStats };
