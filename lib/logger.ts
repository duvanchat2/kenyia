// Logger único (PRD-00 §3): JSON estructurado con pino.
// Prohibido console.log fuera de este módulo (ESLint no-console).
// Transporte: consola en dev; Sentry se integra en el PR de observabilidad (decisión #2).
import pino, { type DestinationStream, type Logger } from "pino";

export type LogContext = {
  requestId?: string;
  tenantId?: string;
  userId?: string;
};

const baseOptions = {
  base: undefined, // sin pid/hostname: el formato lo define PRD-00 §3
  timestamp: pino.stdTimeFunctions.isoTime,
  level: process.env.LOG_LEVEL ?? (process.env.NODE_ENV === "test" ? "silent" : "info"),
};

/** Fábrica con destino inyectable — permite testear el formato del log. */
export function createLogger(destination?: DestinationStream, level?: string): Logger {
  const options = level ? { ...baseOptions, level } : baseOptions;
  return destination ? pino(options, destination) : pino(options);
}

export const logger = createLogger();

/** Child logger con contexto de request: logWith({ requestId }).info({ event }, "...") */
export function logWith(context: LogContext, parent: Logger = logger): Logger {
  return parent.child(context);
}
