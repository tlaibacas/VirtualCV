const title = [
  "Servidor indisponível.",
  "Server unavailable.",
  "Servidor no disponible.",
  "Serveur indisponible.",
] as const;

const subtitle = [
  "Não foi possível estabelecer ligação ao servidor.",
  "Unable to establish a connection to the server.",
  "No se pudo establecer conexión con el servidor.",
  "Impossible d'établir une connexion avec le serveur.",
] as const;

const cause = [
  "O servidor pode estar desligado, inacessível ou em manutenção.",
  "The server may be offline, unreachable, or under maintenance.",
  "El servidor puede estar apagado, inaccesible o en mantenimiento.",
  "Le serveur peut être hors ligne, inaccessible ou en maintenance.",
] as const;

const explanation = [
  "Verifique a sua ligação à Internet ou tente novamente mais tarde.",
  "Check your internet connection or try again later.",
  "Compruebe su conexión a Internet o inténtelo de nuevo más tarde.",
  "Vérifiez votre connexion Internet ou réessayez plus tard.",
] as const;

const availableLanguages = [
  "Estado do servidor:",
  "Server status:",
  "Estado del servidor:",
  "État du serveur :",
] as const;

const technicalInfo = [
  "Informações técnicas:",
  "Technical information:",
  "Información técnica:",
  "Informations techniques :",
] as const;

const errorType = [
  "TIPO DE ERRO: Servidor indisponível",
  "ERROR TYPE: Server unavailable",
  "TIPO DE ERROR: Servidor no disponible",
  "TYPE D'ERREUR : Serveur indisponible",
] as const;

const errorStatus = [
  "ESTADO: Não foi possível estabelecer ligação ao servidor.",
  "STATUS: Unable to establish a connection to the server.",
  "ESTADO: No se pudo establecer conexión con el servidor.",
  "STATUT : Impossible d'établir une connexion avec le serveur.",
] as const;

const footer = [
  "VirtualCV — Suporte técnico",
  "VirtualCV — Technical support",
  "VirtualCV — Soporte técnico",
  "VirtualCV — Assistance technique",
] as const;

export const serverUnavailable = {
  title,
  subtitle,
  cause,
  explanation,
  availableLanguages,
  technicalInfo,
  errorType,
  errorStatus,
  footer,
} as const;
