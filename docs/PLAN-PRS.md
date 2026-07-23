# Plan de PRs — Partner Manager (Kenny&Co)

> Generado por el Agente Planeador de PRs · 2026-07-23
> Fuente de verdad: `CLAUDE.md` (§4 tokens · §6 pantallas · §7 correcciones · §8 roadmap · §11 flujo Git).
> Repo: `https://github.com/duvanchat2/kenyia.git` · base: `main` · datos mock primero, backend después.
> **Prerrequisito:** [PRD-00-FUNDACION.md](PRD-00-FUNDACION.md) — modelo de datos multi-tenant, auth/roles/seguridad, logging, errores, testing y CI. Los PRs 01b/01c/01d lo implementan antes de cualquier pantalla.

---

## Tabla resumen (Fase 1 — MVP)

| PR | Rama | Sprint §8 | Tamaño | Depende de |
|----|------|-----------|--------|------------|
| 01 | `chore/setup-nextjs` | Pre-sprint (§11) | M | — |
| 01b | `chore/fundacion-ci` | Pre-sprint (PRD-00 §5–6) | M | 01 |
| 01c | `chore/fundacion-core` | Pre-sprint (PRD-00 §2–4) | M | 01b |
| 01d | `docs/modelo-datos` | Pre-sprint (PRD-00 §1) | S | 01c |
| 02 | `chore/design-tokens` | Pre-sprint | M | 01 |
| 03 | `chore/layout-shell` | Pre-sprint | M | 02 |
| 04 | `chore/mock-data` | Pre-sprint | M | 01d |
| 05 | `feat/login-cliente` | S01 · Login | M | 02, 01c |
| 06 | `feat/consejo-kenny` | S01 (transversal) | S | 03 |
| 07 | `feat/home-cliente` | S01 · Home Cliente | L | 03, 04, 06 |
| 08 | `feat/ruta-digital-os` | S01 · Ruta Digital OS | M | 03, 04, 06 |
| 09 | `feat/kanban-semana` | S02 · Semana en detalle | L | 07 |
| 10 | `feat/sops-cliente` | S02 · SOP's | L | 07 |
| 11 | `feat/sesiones` | S03 · Sesiones | M | 03, 04 |
| 12 | `feat/entregables` | S03 · Entregables | L | 11 |
| 13 | `feat/calendario-cliente` | S04 · Calendario | M | 04 |
| 14 | `feat/cuenta-cliente` | S04 · Cuenta | M | 13 |
| 15 | `feat/content-studio` | S04 · Content Studio | L | 07 |
| 16 | `chore/layout-gestion` | S05 (base Gestión) | S | 03 |
| 17 | `feat/comando-central` | S05 · Comando Central | L | 16, 04 |
| 18 | `feat/kanban-unificado` | S05 · Kanban Unificado | L | 16, 09 |
| 19 | `feat/clientes-cartera` | S06 · Clientes | M | 16 |
| 20 | `feat/ficha-cliente` | S06 · Ficha Cliente | L | 19 |
| 21 | `feat/calendario-unificado` | S06 · Calendario Unificado | M | 16, 13 |
| 22 | `feat/crear-cliente` | S06 · módulo §7.11 | **BLOQUEADO** | 19, 20 + diseño §7.11 |
| 23 | `feat/contactos-crm` | S07 · Contactos | M | 16 |
| 24 | `feat/libreria-maestra` | S07 · Librería Maestra | M | 16, 10 |
| 25 | `refactor/simplicidad-qa` | S08 · QA | M | 05–24 |

Fase 2 (solo títulos): `feat/finanzas` (§7.12) · `feat/pipeline` (§7.13) · `feat/proyeccion-facturacion` · `feat/export-excel`.
Fase 3 (solo títulos): `feat/partner-bot` · `feat/consulta-transcripciones` · `feat/consejos-autogenerados`.

---

## Detalle de PRs — Fase 1

### PR 01 · `chore(setup): scaffold Next.js 15 + TS + Tailwind v4 + shadcn`
- **Rama:** `chore/setup-nextjs` · **Sprint:** Pre-sprint obligatorio (§11).
- **Entra:** `create-next-app` (App Router, TS estricto), Tailwind v4, shadcn/ui init, `lucide-react`, fuentes Satoshi (Fontshare) + JetBrains Mono + Space Mono, `.gitignore`, subir `CLAUDE.md` + `story_board/` como referencia, README mínimo.
- **NO entra:** tokens completos (PR 02), pantallas, layouts.
- **§7:** ninguna directa.
- **Archivos:** `package.json`, `app/layout.tsx`, `app/globals.css`, `next.config.ts`, `tsconfig.json`, `components.json`, `.gitignore`, `CLAUDE.md`, `story_board/`.
- **Depende de:** nada (primer PR).
- **Aceptación:** `npm run dev` levanta en `localhost:3000` con fondo `#050510` y fuentes cargadas; `npm run build` pasa sin errores.
- **Tamaño:** M

### PR 02 · `chore(tokens): design tokens §4 y primitivas visuales`
- **Rama:** `chore/design-tokens` · **Sprint:** Pre-sprint.
- **Entra:** los colores del §4 como tokens Tailwind v4 (`@theme` en CSS), escala tipográfica, radios (8–18px), sombras glow, gradients K/K1–K4, primitivas base: `GlowCard`, `HudCorners`, `AccentBar`, `StatusDot`, `MonoLabel`.
- **NO entra:** componentes de pantalla, layouts.
- **§7:** ninguna.
- **Archivos:** `app/globals.css` (tokens), `components/ui/*` (shadcn base), `components/primitives/{glow-card,hud-corners,accent-bar,status-dot,mono-label}.tsx`, `lib/tokens.ts`.
- **Depende de:** PR 01.
- **Aceptación:** página `/dev/tokens` (temporal) muestra paleta, tipografía y primitivas; el amarillo `#facc15` solo existe como token `consejo`.
- **Tamaño:** M

### PR 03 · `chore(layout): shell cliente con sidebar 240px y navegación`
- **Rama:** `chore/layout-shell` · **Sprint:** Pre-sprint.
- **Entra:** layout `(cliente)` con sidebar 240px, menú §6 SIN "Biblioteca" (§7.2): Home · Ruta Digital OS · Semana actual · SOP's · Sesiones · Entregables · Calendario · Cuenta · botón "Soporte WhatsApp" (placeholder). Header, estados activos, rutas stub.
- **NO entra:** contenido de pantallas, layout de Gestión (PR 16).
- **§7:** §7.2 (sin Biblioteca).
- **Archivos:** `app/(cliente)/layout.tsx`, `components/layout/sidebar-cliente.tsx`, `app/(cliente)/{home,ruta,semana,sops,sesiones,entregables,calendario,cuenta}/page.tsx` (stubs).
- **Depende de:** PR 02.
- **Aceptación:** navegación entre las 8 rutas funciona; sidebar pixel-perfect vs mocks; sin item "Biblioteca".
- **Tamaño:** M

### PR 04 · `chore(mock): capa de datos mock tipada`
- **Rama:** `chore/mock-data` · **Sprint:** Pre-sprint.
- **Entra:** tipos TS del dominio (Cliente, Semana, Módulo, SOP, Sesión, Entregable, Tarea, Evento, Contacto, LíneaServicio) + datos mock de *Blindaje 360 / Mauricio Corzo* (Semana 2 · Content OS) y del equipo K/K1–K4 (§7.9, genéricos). Funciones de cálculo real (progreso, donuts) sobre los mocks.
- **NO entra:** backend, fetch, DB.
- **§7:** §7.1 (modelo pensado para una sola DB futura), §7.9.
- **Archivos:** `lib/types.ts`, `lib/mock/{cliente,semanas,sops,sesiones,entregables,tareas,eventos,contactos,equipo}.ts`, `lib/progreso.ts`.
- **Depende de:** PR 01.
- **Aceptación:** `tsc` sin errores; los donuts/porcentajes se derivan por cálculo, no hardcodeados.
- **Tamaño:** M

### PR 05 · `feat(login): split cinematográfico con card glass`
- **Rama:** `feat/login-cliente` · **Sprint:** S01 · Login (`Login.dc.html`).
- **Entra:** split branding + card glass (correo + contraseña, **sin Google**), starfield canvas, 2 auroras, inputs electrificados en focus, login mock que enruta por rol (cliente → `/home`, equipo → `/gestion` stub).
- **NO entra:** auth real, recuperación de contraseña.
- **§7:** §7.1 (login único con enrutamiento por rol).
- **Archivos:** `app/login/page.tsx`, `components/login/{starfield,aurora,card-acceso}.tsx`, `lib/auth-mock.ts`.
- **Depende de:** PR 02.
- **Aceptación:** visual fiel al mock; un correo de cliente entra al portal y uno de equipo redirige a `/gestion`; sin botón de Google.
- **Tamaño:** M

### PR 06 · `feat(consejo): componente Consejo de Kenny + chip flotante`
- **Rama:** `feat/consejo-kenny` · **Sprint:** transversal S01.
- **Entra:** callout completo (amarillo `#facc15` exclusivo, 💡, eyebrow "CONSEJO DE KENNY", "X min · Kenny Barrios", botón "Ver →") + variante chip flotante colapsado (esquina inferior derecha) + registro de consejos por pantalla en mocks. Modal de video placeholder.
- **NO entra:** hosting real de videos (VPS después).
- **§7:** ninguna directa; respeta regla de oro §4.
- **Archivos:** `components/consejo-kenny/{callout,chip,modal}.tsx`, `lib/mock/consejos.ts`.
- **Depende de:** PR 03.
- **Aceptación:** en Home renderiza completo; en otras rutas aparece como chip que reabre el callout; el amarillo no se usa en ningún otro componente.
- **Tamaño:** S

### PR 07 · `feat(home): consola de la semana del cliente`
- **Rama:** `feat/home-cliente` · **Sprint:** S01 · Home Cliente.
- **Entra:** Consejo completo + hero glass "¡Hey Mauricio! 👋…" + donut de progreso + 4 KPIs + checklist "Esta semana" + última sesión/SOP + ruta resumida (12 nodos). Todo derivado de mocks (PR 04).
- **NO entra:** interacción del checklist con el Kanban (PR 09), video real.
- **§7:** §7.14 (nada extra al mock).
- **Archivos:** `app/(cliente)/home/page.tsx`, `components/home/{hero,donut-progreso,kpis,checklist,ruta-resumida,ultima-sesion}.tsx`.
- **Depende de:** PR 03, 04, 06.
- **Aceptación:** pixel-perfect vs `Home Cliente.dc.html`; donut calcula sobre las 12 semanas del mock; verbos del vocabulario CLIENTE únicamente.
- **Tamaño:** L

### PR 08 · `feat(ruta): Ruta Digital OS con timeline de 12 semanas`
- **Rama:** `feat/ruta-digital-os` · **Sprint:** S01.
- **Entra:** hero + donut grande + 3 cards maestras (Content violeta / Traffic cyan / Sales ámbar) + timeline 12 semanas en 3 franjas con estados (completada/en curso/bloqueada).
- **NO entra:** navegación al detalle de semana (llega con PR 09).
- **§7:** ninguna directa.
- **Archivos:** `app/(cliente)/ruta/page.tsx`, `components/ruta/{card-modulo,timeline-semanas,nodo-semana}.tsx`.
- **Depende de:** PR 03, 04, 06.
- **Aceptación:** estados de semanas derivados del mock; colores por módulo correctos; fiel a `Ruta Digital OS.dc.html`.
- **Tamaño:** M

### PR 09 · `feat(kanban-semana): Kanban del cliente para la semana actual`
- **Rama:** `feat/kanban-semana` · **Sprint:** S02 · Semana en detalle.
- **Entra:** **Kanban 3 columnas (Por hacer · En proceso · Hecho)** con drag & drop de accionables; al abrir una tarjeta: accionable + cómo hacerlo + recurso descargable (mock). Comentario `// CORRECCIÓN VIDEO §7.3` en el código. Estado persistido en localStorage.
- **NO entra:** la vista lineal original del mock `Semana en detalle.dc.html` (queda solo como referencia de estilo), sincronización con el Kanban de Gestión.
- **§7:** **§7.3**, §7.14.
- **Archivos:** `app/(cliente)/semana/page.tsx`, `components/kanban-cliente/{columna,tarjeta,panel-tarjeta}.tsx`, `lib/mock/tareas.ts` (extiende).
- **Depende de:** PR 07.
- **Aceptación:** arrastrar entre columnas actualiza el estado y el checklist de Home refleja el cambio; panel de tarjeta abre con detalle + botón "Descargar".
- **Tamaño:** L

### PR 10 · `feat(sops): biblioteca de SOP's con desbloqueo progresivo`
- **Rama:** `feat/sops-cliente` · **Sprint:** S02 · SOP's (`Mini-cursos.dc.html`).
- **Entra:** hero + donut + filtros + SOP destacado + 3 franjas por módulo (12 SOP's: Intro + SOP + Plantilla + Entregable). **Lógica de desbloqueo progresivo mock**: SOP bloqueado hasta completar el previo; estado visual candado/desbloqueado. Vocabulario "Desbloquear" (nunca "Asignar").
- **NO entra:** reproducción real de video, desbloqueo manual del admin (llega en Gestión).
- **§7:** **§7.4**, **§7.5**, §7.2.
- **Archivos:** `app/(cliente)/sops/page.tsx`, `components/sops/{card-sop,franja-modulo,filtros,destacado}.tsx`, `lib/desbloqueo.ts`.
- **Depende de:** PR 07.
- **Aceptación:** un SOP con prerrequisito incompleto se ve bloqueado y no abre; marcar el previo como visto (mock) lo desbloquea; grep de "Asignar" en `app/` y `components/` devuelve 0.
- **Tamaño:** L

### PR 11 · `feat(sesiones): galería de grabaciones con bitácora`
- **Rama:** `feat/sesiones` · **Sprint:** S03.
- **Entra:** galería de sesiones (mock) con player placeholder, transcripción y bitácora Gemini (notas + decisiones) como datos mock estructurados y componentes reutilizables.
- **NO entra:** integración Meet/Gemini real, hosting VPS.
- **§7:** §7.6 (estructura de sesión pensada para incrustarse en Entregables).
- **Archivos:** `app/(cliente)/sesiones/page.tsx`, `components/sesiones/{card-sesion,player,transcripcion,bitacora}.tsx`, `lib/mock/sesiones.ts` (extiende).
- **Depende de:** PR 03, 04.
- **Aceptación:** abrir una sesión muestra video placeholder + transcripción + bitácora; los componentes `player/transcripcion` son importables desde Entregables.
- **Tamaño:** M

### PR 12 · `feat(entregables): núcleo del valor con sesión incrustada`
- **Rama:** `feat/entregables` · **Sprint:** S03.
- **Entra:** 3 franjas (entregado / en construcción / próximo); al abrir un entregable: **video de sesión + transcripción + documento juntos** (reutilizando componentes del PR 11). Documento renderizado nativo en el portal (mock rich-text), sin PDF suelto. Comentario `// CORRECCIÓN VIDEO §7.6`.
- **NO entra:** editor del documento (Gestión/futuro), export.
- **§7:** **§7.6**, §7.14.
- **Archivos:** `app/(cliente)/entregables/page.tsx`, `app/(cliente)/entregables/[id]/page.tsx`, `components/entregables/{franja,card,detalle}.tsx`.
- **Depende de:** PR 11.
- **Aceptación:** detalle de entregable muestra las 3 piezas juntas; estados de franja derivados del mock; fiel a `Entregables.dc.html`.
- **Tamaño:** L

### PR 13 · `feat(calendario): calendario del cliente`
- **Rama:** `feat/calendario-cliente` · **Sprint:** S04.
- **Entra:** vista calendario con sesiones + entregables + deadlines desde mocks; botón "Unirse" placeholder. Modelo de eventos compatible con futura sync Google Calendar (§7.8) pero **sin** la integración.
- **NO entra:** Google Calendar API (placeholder documentado), notificaciones.
- **§7:** §7.8 (solo preparación del modelo).
- **Archivos:** `app/(cliente)/calendario/page.tsx`, `components/calendario/{mes,evento,leyenda}.tsx`, `lib/mock/eventos.ts` (extiende).
- **Depende de:** PR 04.
- **Aceptación:** eventos coloreados por tipo según tokens; mes navegable; fiel a la parte Calendario de `Calendario y Cuenta.dc.html`.
- **Tamaño:** M

### PR 14 · `feat(cuenta): cuenta del cliente con tabs`
- **Rama:** `feat/cuenta-cliente` · **Sprint:** S04.
- **Entra:** tabs Datos / Equipo / Consejos (hub de videos) / Soporte / Configuración con datos mock; botón Soporte WhatsApp como link `wa.me` placeholder.
- **NO entra:** edición real de datos, pagos.
- **§7:** §7.9 (equipo genérico K1–K4).
- **Archivos:** `app/(cliente)/cuenta/page.tsx`, `components/cuenta/tabs/*.tsx`.
- **Depende de:** PR 13 (comparten el multi-page del mock).
- **Aceptación:** 5 tabs navegables; hub de Consejos lista los videos mock; fiel al mock.
- **Tamaño:** M

### PR 15 · `feat(content-studio): tablero de contenido + calendar + cola`
- **Rama:** `feat/content-studio` · **Sprint:** S04 · pantalla nueva (§7.7), **sin mock .dc.html — diseñar con el sistema visual §4 y validar con Kenny antes de merge**.
- **Entra (v1 mock):** tablero tipo Miro simple para líneas de contenido (cards arrastrables), Content Calendar (vista mensual) con export CSV mock, cola de publicación con estados (borrador/programado/publicado).
- **NO entra:** autopublicación real a Meta, integración TikTok, adaptación del módulo existente de Kenny (requiere acceso a ese código — decisión pendiente).
- **§7:** **§7.7**, §7.14.
- **Archivos:** `app/(cliente)/content-studio/page.tsx`, `components/content-studio/{tablero,calendar,cola}.tsx`, `lib/mock/contenido.ts`.
- **Depende de:** PR 07.
- **Aceptación:** crear/arrastrar cards de línea de contenido; calendar muestra piezas programadas; export descarga CSV; UI mínima (regla §7.14).
- **Tamaño:** L

### PR 16 · `chore(gestion): shell de la capa GESTIÓN`
- **Rama:** `chore/layout-gestion` · **Sprint:** base S05.
- **Entra:** layout `(gestion)` con header `#0a0a14`, sidebar 240px con bloque GESTIÓN + bloque PORTAL CLIENTES (lista con "Ver como cliente" stub), estilo denso sin glass, rutas stub de las 7 pantallas.
- **NO entra:** contenido de pantallas.
- **§7:** §7.1 (misma app, ruta por rol).
- **Archivos:** `app/(gestion)/layout.tsx`, `components/layout/sidebar-gestion.tsx`, stubs de rutas.
- **Depende de:** PR 03.
- **Aceptación:** navegación gestión completa; cero glassmorphism; "Ver como cliente" navega al portal del cliente mock.
- **Tamaño:** S

### PR 17 · `feat(comando-central): dashboard "Buenos días, Kenny"`
- **Rama:** `feat/comando-central` · **Sprint:** S05.
- **Entra:** 4 KPIs + agenda del día + Pin "Urgente Kenny" (rojo) + clientes activos + actividad reciente + donut de ingresos por línea (colores §4 por línea de servicio), todo mock calculado.
- **NO entra:** finanzas reales (Fase 2).
- **§7:** §7.14.
- **Archivos:** `app/(gestion)/comando/page.tsx`, `components/gestion/comando/*.tsx`.
- **Depende de:** PR 16, 04.
- **Aceptación:** fiel a `Comando Central.dc.html`; donut por línea usa la codificación §4.
- **Tamaño:** L

### PR 18 · `feat(kanban-unificado): Kanban de gestión con delegación`
- **Rama:** `feat/kanban-unificado` · **Sprint:** S05.
- **Entra:** 4 columnas (Por hacer · En curso · En revisión · Entregado), filtros por cliente/módulo, 6 tipos de tarea, panel lateral editable con **Delegar a K/K1–K4** (avatares gradient, genéricos §7.9). Reutiliza primitivas del Kanban cliente.
- **NO entra:** sync bidireccional real con el Kanban del cliente (mock compartido basta).
- **§7:** §7.9, §7.5 (verbos), §7.14.
- **Archivos:** `app/(gestion)/kanban/page.tsx`, `components/gestion/kanban/*.tsx`.
- **Depende de:** PR 16, 09.
- **Aceptación:** filtrar por cliente reduce tarjetas; delegar cambia avatar; drag & drop entre 4 columnas.
- **Tamaño:** L

### PR 19 · `feat(clientes): cartera de clientes`
- **Rama:** `feat/clientes-cartera` · **Sprint:** S06.
- **Entra:** lista maestra + KPIs + widget de proyección de facturación (mock, ej. hueco en octubre) + fichas resumen + historial.
- **NO entra:** creación de clientes (PR 22, bloqueado).
- **§7:** ninguna directa.
- **Archivos:** `app/(gestion)/clientes/page.tsx`, `components/gestion/clientes/*.tsx`.
- **Depende de:** PR 16.
- **Aceptación:** fiel a `Clientes.dc.html`; click en cliente navega a la ficha (PR 20 la completa).
- **Tamaño:** M

### PR 20 · `feat(ficha-cliente): expediente con "Ver como cliente"`
- **Rama:** `feat/ficha-cliente` · **Sprint:** S06.
- **Entra:** expediente completo (timeline 12 sem, salud, financiero mock, **notas internas SOLO ADMIN**, equipo asignado, decisiones) + botón **"Ver como cliente"** que teletransporta al portal + botón "Exportar" placeholder.
- **NO entra:** export real a PDF/carta.
- **§7:** §7.5 (verbos de gestión).
- **Archivos:** `app/(gestion)/clientes/[id]/page.tsx`, `components/gestion/ficha/*.tsx`.
- **Depende de:** PR 19.
- **Aceptación:** "Ver como cliente" abre el Home del cliente; las notas internas no existen en ninguna ruta `(cliente)`.
- **Tamaño:** L

### PR 21 · `feat(calendario-unificado): mes de todos los clientes`
- **Rama:** `feat/calendario-unificado` · **Sprint:** S06.
- **Entra:** vista mensual multi-cliente, 6 tipos de evento por color, alertas de conflicto y sesiones sin confirmar (mock). Reutiliza componentes del PR 13.
- **NO entra:** Google Calendar API real (§7.8, integración posterior).
- **§7:** §7.8 (preparación).
- **Archivos:** `app/(gestion)/calendario/page.tsx`, `components/gestion/calendario/*.tsx`.
- **Depende de:** PR 16, 13.
- **Aceptación:** eventos de ≥2 clientes mock visibles; alerta de conflicto renderiza cuando dos sesiones se solapan.
- **Tamaño:** M

### PR 22 · `feat(crear-cliente): módulo de creación de clientes` — 🔒 BLOQUEADO
- **Rama:** `feat/crear-cliente` · **Sprint:** S06 · **§7.11 pendiente de diseño**.
- **Alcance previsto:** crear usuario-cliente, amarrarlo a su dashboard, desbloquear recursos iniciales, enviar el brief. **No abrir la rama hasta tener el diseño aprobado por Kenny** (definir antes del Sprint 06 según §7.11).
- **Depende de:** PR 19, 20 + decisión de diseño.
- **Tamaño:** L (estimado)

### PR 23 · `feat(contactos): CRM con 247 contactos`
- **Rama:** `feat/contactos-crm` · **Sprint:** S07.
- **Entra:** tabla con filtros (Clientes activos / Ex-clientes / Prospectos / Miembros Club), tipo + empresa + WhatsApp + "Requieren seguimiento", mocks realistas.
- **NO entra:** import/export, pipeline (Fase 2).
- **§7:** §7.14.
- **Archivos:** `app/(gestion)/contactos/page.tsx`, `components/gestion/contactos/*.tsx`, `lib/mock/contactos.ts` (extiende).
- **Depende de:** PR 16.
- **Aceptación:** filtros por segmento funcionan; colores por segmento según codificación §4.
- **Tamaño:** M

### PR 24 · `feat(libreria): Librería Maestra con activación global`
- **Rama:** `feat/libreria-maestra` · **Sprint:** S07.
- **Entra:** catálogo por 7 áreas (colores §4, Visión = dorado); crear un SOP mock aquí lo agrega a "Actualizaciones" de los SOP's del cliente mock (**§7.10 demostrado con mocks**). Verbo "Desbloquear".
- **NO entra:** upload real de archivos/videos (VPS después).
- **§7:** **§7.10**, §7.5.
- **Archivos:** `app/(gestion)/libreria/page.tsx`, `components/gestion/libreria/*.tsx`.
- **Depende de:** PR 16, 10.
- **Aceptación:** crear un recurso en la Librería lo hace aparecer en la vista SOP's del cliente; no existe flujo de crear SOP dentro de la ficha del cliente.
- **Tamaño:** M

### PR 25 · `refactor(simplicidad): QA + pasada de simplicidad §7.14`
- **Rama:** `refactor/simplicidad-qa` · **Sprint:** S08.
- **Entra:** auditoría de vocabulario (verbos cerrados §6), regla de oro de colores, eliminación de UI no pedida, revisión responsive, fixes de QA con clientes reales.
- **Depende de:** todos los anteriores mergeados.
- **Aceptación:** checklist §11 en verde en todas las pantallas; grep "Asignar" = 0; amarillo solo en Consejo de Kenny.
- **Tamaño:** M

---

## Fase 2 — Inteligencia (solo títulos, no planear aún)
- `feat/finanzas` — números grandes: facturación, utilidad, flujo de caja 90 días (§7.12).
- `feat/pipeline` — oportunidades + meta + deadline anti-hueco (§7.13).
- `feat/export-excel` — exports para contabilidad.
- Integraciones reales: auth, DB multi-tenant, Google Calendar (§7.8), Meet/Gemini, WhatsApp, pasarela COP.

## Fase 3 — IA (solo títulos)
- `feat/partner-bot` · `feat/consulta-transcripciones` · `feat/consejos-autogenerados`.

---

## Riesgos y decisiones pendientes

1. **§7.11 (crítico):** el módulo de creación de clientes no tiene diseño. Debe definirse **antes del Sprint 06** o el PR 22 bloquea el cierre de la Fase 1. Acción: sesión de diseño con Kenny durante Sprint 04–05.
2. **Content Studio sin mock:** es la única pantalla del MVP sin `.dc.html`. Riesgo de retrabajo — validar wireframe con Kenny antes de codificar el PR 15.
3. **Módulo de autopublicación existente:** §7.7 pide reutilizar código de otro proyecto de Kenny. Sin acceso a ese repo no se puede estimar la adaptación multi-cliente; en Fase 1 solo se mockea la cola.
4. **Fuente Satoshi por CDN (Fontshare):** confirmar licencia/disponibilidad; fallback local recomendado.
5. **"Producción real por sprint" (§8) sin infra definida:** falta decidir hosting del Next.js (¿el VPS propio?) y dominio antes de mergear el PR 05.
6. **Sync Kanban cliente ↔ gestión:** en Fase 1 comparten mocks; el contrato real se define cuando llegue la DB (§7.1). Documentar supuestos en PR 09/18.
7. **Google Calendar bidireccional (§7.8):** queda como placeholder, pero el modelo de eventos del PR 13 debe diseñarse pensando en esa sync para no rehacerlo.
