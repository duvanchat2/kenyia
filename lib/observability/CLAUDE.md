# lib/observability — Logging, errores y trazabilidad

> Deriva de docs/PRD-00-FUNDACION.md §3–4. El CLAUDE.md raíz manda en conflictos.
> Movido aquí en el PR 01c (`chore/fundacion-core`).

## Estado actual (PR 01c)
- `lib/logger.ts`: pino con `base: undefined` + timestamp ISO; `createLogger(destination)` para tests y `logWith({ requestId, tenantId, userId })` para el contexto de request. `LOG_LEVEL` configurable; silencioso en tests.
- `lib/errors.ts`: `AppError` + `NotFoundError` (404) · `ForbiddenError` (403) · `ValidationError` (422) · `IntegrationError` (502), con `Result<T>` y los helpers `okResult`/`errorResult` (nunca filtran detalle técnico al usuario).
- `lib/request-id.ts`: `x-request-id` generado en el middleware y leído con `getRequestId()`.
- `lib/debug.ts`: `isDebugUi()` — `NEXT_PUBLIC_DEBUG_UI=true` y nunca en producción.
- `app/error.tsx` + `app/not-found.tsx` sobre `components/errors/error-view.tsx` (visual §4; coral `#ef4444` solo en tono crítico). Los route groups `(cliente)`/`(gestion)` añadirán los suyos reutilizando el componente (PRs 03 y 16).
- **Pendiente:** captura Sentry (decisión #2) y `activity_log` de negocio (llega con la DB).

## Reglas
- **Logger único** `lib/logger.ts` con **pino**: JSON estructurado `{ level, timestamp ISO, requestId, tenantId?, userId?, event, meta }`. **Prohibido `console.log`** (ESLint `no-console`, única excepción: el propio logger). Transporte consola en dev, Sentry en producción.
- **requestId propagado:** header → logger → Sentry, para correlacionar un error de UI con su log de servidor. Flag `DEBUG_UI` en dev muestra el `requestId` en pantallas de error.
- **Sentry (free tier):** captura en server actions, route handlers y `error.tsx`. Integración Supabase: al final del Sprint 04.
- **Dos logs, dos propósitos:** `activity_log` (tabla §1.2) = log de NEGOCIO (quién desbloqueó, delegó, impersonó — alimenta "Actividad reciente"). El logger técnico NO lo sustituye ni al revés.
- **Errores tipados** en `lib/errors.ts`: `AppError` base con `code`, `httpStatus`, `userMessage` (español warm-tech) y `cause`. Subclases: `NotFoundError`, `ForbiddenError`, `ValidationError`, `IntegrationError`.
- **Resultado tipado** en server actions: `{ ok: true, data } | { ok: false, error: { code, message } }` — nunca throw sin capturar hacia el cliente.
- **UI de error:** `error.tsx` y `not-found.tsx` por route group, con el sistema visual §4 raíz (rojo coral `#ef4444` solo crítico); mensajes en español sin detalles técnicos — el detalle va al logger con `requestId`.

## Snippets
```ts
// lib/logger.ts
import pino from 'pino';
export const logger = pino({ base: undefined, timestamp: pino.stdTimeFunctions.isoTime });
// uso: logger.info({ requestId, tenantId, event: 'sop_unlock', meta: { sopId } }, 'SOP desbloqueado');
```
```ts
// lib/errors.ts
export class AppError extends Error {
  constructor(
    public code: string,
    public httpStatus: number,
    public userMessage: string, // español, warm-tech
    public cause?: unknown,
  ) { super(code); }
}
export class ForbiddenError extends AppError {
  constructor(cause?: unknown) { super('FORBIDDEN', 403, 'No tienes acceso a este recurso.', cause); }
}
```

## Checklist para PRs de esta área
- [ ] Cero `console.log`; todo pasa por `lib/logger.ts` con `event` y `requestId`.
- [ ] Errores lanzados son subclases de `AppError`; server actions devuelven resultado tipado.
- [ ] Acciones de negocio relevantes escriben en `activity_log` (además del logger técnico).
- [ ] `error.tsx`/`not-found.tsx` presentes en el route group tocado, con visual §4.
- [ ] Captura Sentry en los nuevos handlers; `requestId` correlacionable extremo a extremo.
- [ ] Tests de la jerarquía/formateo de errores en el MISMO PR (DoD).
