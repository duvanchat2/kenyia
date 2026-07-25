# lib/security — Auth, roles y seguridad

> Deriva de docs/PRD-00-FUNDACION.md §2. El CLAUDE.md raíz manda en conflictos.
> Movido aquí en el PR 01c (`chore/fundacion-core`).

## Estado actual (PR 01c)
- `lib/auth/session.ts`: tipos `Role`/`Session` (solo `client` y `admin`, §7.9) + parseo defensivo de la cookie `pm_session`. **Sesión mock**: hoy la cookie es JSON plano y NO está firmada — la reemplaza Supabase Auth en su PR; no usar en producción con datos reales.
- `lib/auth/routing.ts`: `decideRoute()` puro (sin sesión → `/login`; `client` nunca entra a `/gestion`; un `admin` sí puede navegar el portal del cliente = "Ver como cliente").
- `middleware.ts`: aplica `decideRoute`, genera/propaga `x-request-id` y loguea los redirects. Runtime Node.js para poder usar pino.
- `next.config.ts`: CSP básica (permite el CDN de Fontshare para Satoshi), `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS.
- **Pendiente de PRs posteriores:** Zod en server actions, rate limiting de login, RLS/pgTAP, URLs firmadas de medios, `activity_log` de impersonación.

## Reglas
- **Login único** email+contraseña (sin Google), Supabase Auth. Enruta por rol (§7.1): `client` → `(cliente)`, `admin` → `(gestion)`. Sesión: cookie httpOnly.
- **Roles v1: solo `client` y `admin`.** K1–K4 NO son roles ni cuentas (§7.9): son valores de `assignee`. Si algún día hay accesos por miembro, se añade rol `operator` sin migrar datos.
- **Middleware por route group:** `middleware.ts` protege `(cliente)` y `(gestion)`; un `client` nunca alcanza rutas de gestión, y viceversa a nivel de datos vía RLS.
- **"Ver como cliente":** impersonación acotada al tenant, SIEMPRE registrada en `activity_log` (`impersonate_start`/`impersonate_stop`); nunca cambia la sesión real del admin.
- **Validación Zod** en toda server action y route handler; nunca confiar en input del cliente.
- **RLS obligatoria** en toda tabla con `tenant_id`; las notas internas SOLO ADMIN de la ficha jamás son legibles por rol `client`.
- **Secretos:** solo en env (`.env.local` git-ignored; `.env.example` versionado con claves vacías). Nunca secretos en código ni en el bundle cliente.
- **Headers** de seguridad en `next.config.ts` (CSP básica, `X-Frame-Options`, `Referrer-Policy`).
- **Rate limiting de login:** bloqueo progresivo tras N intentos fallidos.
- **Medios (VPS Hostinger):** URLs firmadas/token por tenant, expiración corta; CORS con allowlist estricta del dominio de la app (sin comodines, sin hotlinking).
- Dependencias: `npm audit --audit-level=high` en CI + Dependabot activo.

## Snippets
```ts
// middleware.ts — enrutamiento por rol (§7.1)
export async function middleware(req: NextRequest) {
  const session = await getSession(req);
  if (!session) return NextResponse.redirect(new URL('/login', req.url));
  const isGestion = req.nextUrl.pathname.startsWith('/gestion');
  if (isGestion && session.role !== 'admin') return NextResponse.redirect(new URL('/home', req.url));
  return NextResponse.next();
}
```
```ts
// server action con Zod + resultado tipado
const UnlockSopSchema = z.object({ tenantId: z.string().uuid(), sopId: z.string().uuid() });
export async function unlockSop(input: unknown): Promise<Result<TenantSopState>> {
  const parsed = UnlockSopSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: { code: 'VALIDATION', message: 'Datos inválidos' } };
  // ... registra en activity_log: action 'sop_unlock' (§7.4/§7.5)
}
```

## Checklist para PRs de esta área
- [ ] Toda server action / route handler valida con Zod y devuelve resultado tipado.
- [ ] Ninguna ruta `(gestion)` accesible con rol `client` (test E2E) y viceversa.
- [ ] Impersonación registrada en `activity_log`; sesión real intacta.
- [ ] Cero secretos en código; `.env.example` actualizado si hay variable nueva.
- [ ] Media URLs firmadas por tenant; ninguna URL pública adivinable.
- [ ] Tests (unit + E2E de aislamiento), logging estructurado y errores tipados en el MISMO PR (DoD).
