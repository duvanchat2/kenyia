// Sesión mock (PRD-00 §2.2). Roles v1: solo `client` y `admin`.
// K1–K4 NO son roles ni cuentas (§7.9): son valores del campo `assignee`.
// El PR feat/login-cliente consume esta capa; la sesión real (Supabase Auth)
// la reemplaza sin tocar el middleware ni las pantallas.

export const ROLES = ["client", "admin"] as const;
export type Role = (typeof ROLES)[number];

export type Session = {
  userId: string;
  role: Role;
  tenantId?: string; // ausente en equipo interno (users.tenant_id NULL)
};

/** Cookie httpOnly de sesión (PRD-00 §2.1). Mock: guarda el JSON de la sesión. */
export const SESSION_COOKIE = "pm_session";

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

/** Parsea el valor de la cookie de sesión. Devuelve null si es inválida o ausente. */
export function parseSession(raw: string | undefined | null): Session | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    const { userId, role, tenantId } = parsed as Record<string, unknown>;
    if (typeof userId !== "string" || !userId || !isRole(role)) return null;
    if (tenantId !== undefined && typeof tenantId !== "string") return null;
    return tenantId === undefined ? { userId, role } : { userId, role, tenantId };
  } catch {
    return null;
  }
}

export function serializeSession(session: Session): string {
  return JSON.stringify(session);
}
