// Jerarquía de errores tipados (PRD-00 §4).
// userMessage: español, tono warm-tech, sin detalles técnicos — el detalle va al logger.

export class AppError extends Error {
  constructor(
    public code: string,
    public httpStatus: number,
    public userMessage: string,
    public cause?: unknown,
  ) {
    super(code);
    this.name = new.target.name;
  }
}

export class NotFoundError extends AppError {
  constructor(cause?: unknown) {
    super(
      "NOT_FOUND",
      404,
      "No encontramos lo que buscas. Revisa la ruta o vuelve al inicio.",
      cause,
    );
  }
}

export class ForbiddenError extends AppError {
  constructor(cause?: unknown) {
    super("FORBIDDEN", 403, "No tienes acceso a este recurso.", cause);
  }
}

export class ValidationError extends AppError {
  constructor(cause?: unknown) {
    super("VALIDATION", 422, "Algunos datos no son válidos. Revisa e intenta de nuevo.", cause);
  }
}

export class IntegrationError extends AppError {
  constructor(cause?: unknown) {
    super(
      "INTEGRATION",
      502,
      "Un servicio externo no respondió. Intenta de nuevo en unos minutos.",
      cause,
    );
  }
}

// Resultado tipado de server actions (PRD-00 §4): nunca throw sin capturar hacia el cliente.
export type Result<T> =
  { ok: true; data: T } | { ok: false; error: { code: string; message: string } };

export function okResult<T>(data: T): Result<T> {
  return { ok: true, data };
}

export function errorResult<T>(error: unknown): Result<T> {
  if (error instanceof AppError) {
    return { ok: false, error: { code: error.code, message: error.userMessage } };
  }
  return {
    ok: false,
    error: { code: "UNKNOWN", message: "Algo salió mal. Ya estamos revisándolo." },
  };
}
