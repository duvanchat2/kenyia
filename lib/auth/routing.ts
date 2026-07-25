// Decisión de enrutamiento por rol (§7.1 · login único con dos rutas).
// Función pura para poder testearla sin levantar Next.

import type { Role, Session } from "./session";

export const LOGIN_PATH = "/login";
export const CLIENT_HOME = "/home";
export const ADMIN_HOME = "/gestion";

/** Rutas de la capa CLIENTE (§6, sin "Biblioteca" — §7.2). */
const CLIENT_PREFIXES = [
  "/home",
  "/ruta",
  "/semana",
  "/sops",
  "/sesiones",
  "/entregables",
  "/calendario",
  "/cuenta",
  "/content-studio",
];

/** Rutas de la capa GESTIÓN. */
const ADMIN_PREFIXES = ["/gestion"];

/** Rutas accesibles sin sesión. */
const PUBLIC_PREFIXES = ["/", "/login"];

function matches(pathname: string, prefixes: string[]): boolean {
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export function isPublicPath(pathname: string): boolean {
  return PUBLIC_PREFIXES.includes(pathname) || matches(pathname, ["/login"]);
}

export function isClientPath(pathname: string): boolean {
  return matches(pathname, CLIENT_PREFIXES);
}

export function isAdminPath(pathname: string): boolean {
  return matches(pathname, ADMIN_PREFIXES);
}

/** Destino tras autenticarse, según el rol (§7.1). */
export function homeForRole(role: Role): string {
  return role === "admin" ? ADMIN_HOME : CLIENT_HOME;
}

export type RouteDecision =
  { type: "next" } | { type: "redirect"; to: string; reason: "unauthenticated" | "forbidden" };

/**
 * Regla: sin sesión → /login. Un `client` nunca alcanza rutas de gestión.
 * Un `admin` entrando a rutas de cliente se permite: es "Ver como cliente" (§6),
 * la impersonación acotada se registra en activity_log cuando exista la DB.
 */
export function decideRoute(pathname: string, session: Session | null): RouteDecision {
  if (isPublicPath(pathname)) return { type: "next" };

  if (!session) {
    return { type: "redirect", to: LOGIN_PATH, reason: "unauthenticated" };
  }

  if (isAdminPath(pathname) && session.role !== "admin") {
    return { type: "redirect", to: CLIENT_HOME, reason: "forbidden" };
  }

  return { type: "next" };
}
