import { describe, expect, it } from "vitest";

import {
  AppError,
  errorResult,
  ForbiddenError,
  IntegrationError,
  NotFoundError,
  okResult,
  ValidationError,
} from "./errors";

describe("AppError hierarchy", () => {
  it("exposes code, httpStatus and a spanish user message", () => {
    const error = new ForbiddenError();
    expect(error).toBeInstanceOf(AppError);
    expect(error.code).toBe("FORBIDDEN");
    expect(error.httpStatus).toBe(403);
    expect(error.userMessage).toBe("No tienes acceso a este recurso.");
  });

  it("keeps the original cause for the logger", () => {
    const cause = new Error("supabase timeout");
    expect(new IntegrationError(cause).cause).toBe(cause);
  });

  it("maps each subclass to its http status", () => {
    expect(new NotFoundError().httpStatus).toBe(404);
    expect(new ValidationError().httpStatus).toBe(422);
    expect(new IntegrationError().httpStatus).toBe(502);
  });

  it("never leaks technical details in the user message", () => {
    const error = new IntegrationError(new Error("ECONNREFUSED 10.0.0.3:5432"));
    expect(error.userMessage).not.toContain("ECONNREFUSED");
  });
});

describe("Result helpers", () => {
  it("wraps successful data", () => {
    expect(okResult({ id: "1" })).toEqual({ ok: true, data: { id: "1" } });
  });

  it("maps an AppError to its code and user message", () => {
    expect(errorResult(new ValidationError())).toEqual({
      ok: false,
      error: {
        code: "VALIDATION",
        message: "Algunos datos no son válidos. Revisa e intenta de nuevo.",
      },
    });
  });

  it("hides unknown errors behind a generic message", () => {
    const result = errorResult(new Error("column tenant_id does not exist"));
    expect(result).toEqual({
      ok: false,
      error: { code: "UNKNOWN", message: "Algo salió mal. Ya estamos revisándolo." },
    });
  });
});
