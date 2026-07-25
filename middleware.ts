import { NextResponse, type NextRequest } from "next/server";

import { decideRoute } from "@/lib/auth/routing";
import { parseSession, SESSION_COOKIE } from "@/lib/auth/session";
import { logWith } from "@/lib/logger";
import { newRequestId, REQUEST_ID_HEADER } from "@/lib/request-id";

// Middleware en runtime Node.js para poder usar el logger único (pino, PRD-00 §3).
export const config = {
  runtime: "nodejs",
  // Excluye estáticos y assets del pipeline de auth.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};

export function middleware(request: NextRequest) {
  // requestId: se reutiliza el entrante (proxy/CI) o se genera uno nuevo.
  const requestId = request.headers.get(REQUEST_ID_HEADER) ?? newRequestId();
  const session = parseSession(request.cookies.get(SESSION_COOKIE)?.value);
  const { pathname } = request.nextUrl;

  const decision = decideRoute(pathname, session);

  const log = logWith({
    requestId,
    userId: session?.userId,
    tenantId: session?.tenantId,
  });

  if (decision.type === "redirect") {
    log.warn(
      { event: "auth_redirect", meta: { pathname, to: decision.to, reason: decision.reason } },
      "Acceso redirigido por el middleware",
    );
    const response = NextResponse.redirect(new URL(decision.to, request.url));
    response.headers.set(REQUEST_ID_HEADER, requestId);
    return response;
  }

  // Propaga el requestId hacia los server components y de vuelta al cliente.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(REQUEST_ID_HEADER, requestId);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set(REQUEST_ID_HEADER, requestId);
  return response;
}
