# Partner Manager — Sistema operativo de Kenny&Co

> Memoria de proyecto para Claude Code. Léela completa antes de tocar código.
> Consolidada desde `story_board/` (blueprint v1.0) **+ correcciones acordadas en la reunión de definición (video `meeting/2026-07-21`)**.

---

## 1. Qué es

**Partner Manager** es la plataforma propietaria de **Kenny&Co** (consultoría de estrategia digital de Kenny Barrios · @kennypartner). Convierte una consultoría personalista en un producto escalable sin diluir la calidad premium.

Es una app web de **dos capas sobre un login único**:

- **CLIENTE** — el dueño de empresa vive su servicio **Digital OS** (12 semanas guiadas). Debe sentirse como un SaaS de $6M+ COP/mes, no un servicio fragmentado.
- **GESTIÓN / ADMIN** — Kenny y su equipo (K1–K4) operan la agencia desde una sola consola: clientes, tareas, calendario, librería, finanzas, pipeline, CRM. Reemplaza el caos actual de Notion + Drive + Excel + WhatsApp.

**Concepto rector:** es el sistema que separa una consultoría que factura $50M/mes de una que factura $500M/mes. Meta de negocio: escalar a **~$100.000 USD/mes** de facturación.

**Cliente de ejemplo en todos los mocks:** *Blindaje 360 · Mauricio Corzo · Fundador*. **Admin:** *Kenny Barrios · Founder*.

---

## 2. Estado actual y alcance

- **Diseño:** hi-fi terminado. Las 18 pantallas están como mockups de referencia en `story_board/*.dc.html` **(especificación visual, NO código a copiar)**. Documento maestro en `story_board/01-…05-*.html` + `story_board/README.md` + `story_board/CLAUDE.md`.
- **Código:** **aún no existe.** Este `CLAUDE.md` inicia el proyecto real desde cero.
- **Proyecto independiente:** se construye **separado** del otro proyecto de Kenny (el de la comunidad/partners). Los "partners" y la marca blanca son visión futura, fuera de alcance por ahora.
- **Tarea:** recrear los `.dc.html` **pixel-perfect** en un stack real, capa CLIENTE primero, con datos mock antes que backend.

---

## 3. Stack técnico

- **Frontend:** Next.js 15+ (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui
- **Íconos:** `lucide-react` (los mocks usan SVG inline estilo Lucide/Tabler, stroke 1.6–1.8px)
- **Fuentes (CDN):** Satoshi (Fontshare) · JetBrains Mono + Space Mono (Google Fonts)
- **Hosting de medios (videos SOP's, grabaciones, recursos):** **VPS propio** (decisión del video)
- **Integraciones a implementar de verdad (hoy placeholder):** Auth email+contraseña · Base de datos multi-tenant · Google Meet (unirse/grabación) · **Google Calendar (sync bidireccional vía API)** · WhatsApp (soporte) · Gemini (bitácoras/transcripción/decisiones de sesión) · pasarela de pago COP
- **Primero:** extraer tokens de color/tipografía a `tailwind.config` y componentes shadcn base antes de escalar pantallas.

---

## 4. Sistema visual — "Sistema operativo cinematográfico"

Dark premium con glow selectivo. Liquid Glass + Sci-fi HUD, legible y operable. **Es identidad de marca — NO hay light mode.**

### Design tokens · Colores
| Token | Hex | Uso |
|---|---|---|
| Fondo cósmico | `#050510` | Fondo de toda la app |
| Header admin | `#0a0a14` | Barra superior en GESTIÓN |
| Superficie 1 | `#0d0d18` | Cards, sidebar |
| Superficie 2 | `#151525` | Cards elevadas, filas internas |
| Cyan primario | `#22d3ee` | Sistema / acciones primarias / "en curso" / Traffic OS |
| Violeta | `#a855f7` | Content OS / Consultorías |
| Ámbar | `#f59e0b` | Sales OS / alertas / en riesgo / Conferencias |
| Verde lima | `#84cc16` | Completado / saludable / cobrado |
| Verde esmeralda | `#10b981` | Cursos / área Operación |
| Magenta | `#ec4899` | Mentorías 1a1 / miembros Club / tarea "Contenido" |
| Dorado | `#eab308` | Área "Visión" (Librería) |
| Rojo coral | `#ef4444` | Urgente / crítico / vencido |
| Amarillo | `#facc15` | **EXCLUSIVO** del componente "Consejo de Kenny" |
| Blanco puro | `#ffffff` | Headers, KPIs, títulos |
| Gris cálido | `#a193b8` | Texto secundario |
| Gris tenue | `#6f6685` / `#8b82a0` | Metadatos, labels mono |

**Regla de oro:** cada color se usa SOLO en su función. Amarillo nunca fuera del Consejo de Kenny.

### Codificación por línea de servicio
PARTNER → Cyan · CONSULTORÍAS → Violeta · CURSOS → Verde esmeralda · CLUB → Magenta · OTROS → Ámbar

### Avatares de equipo (gradients)
K (Kenny) `#22d3ee→#a855f7` · K1 `#a855f7→#7c3aed` · K2 `#10b981→#059669` · K3 `#f59e0b→#d97706` · K4 `#ec4899→#be185d`

### Tipografía
Display/Hero: Satoshi Black (900) · UI/títulos: Satoshi Bold/Medium · Body: Satoshi Regular · Mono (labels, cifras, código): JetBrains Mono + Space Mono. Labels de sección: Space Mono uppercase, `letter-spacing 0.1–0.2em`, 8.5–11px.

### Lenguaje visual
- **Glassmorphism SOLO en cards hero del CLIENTE** (Login, Home, Ruta, SOP's): `backdrop-filter: blur(16–24px)`, borde 1px translúcido, tinte del acento.
- **GESTIÓN:** dark sólido tipo Linear/Vercel, cero glass, densidad alta.
- **Corners HUD** (líneas en L en las 4 esquinas) en cards cinematográficas del CLIENTE.
- **Glow:** sombras de color, nunca negras. Ej: `box-shadow: 0 12px 30px -10px rgba(34,211,238,0.5)`.
- **Border-radius:** 8–9px (chips/botones), 11–14px (cards), 16–18px (heroes).
- **Barra de acento:** franja vertical 3px del color de la categoría en el borde izquierdo de cards.
- **Dots de estado** pulsantes en elementos activos.
- **Densidad:** Hero moments (Login, Home, Ruta, SOP's) → glow ALTO. Trabajo operativo (Kanban, tablas, calendarios, GESTIÓN) → glow BAJO, limpio.

**Referentes:** Plane, Vercel dashboard, Linear, Cyberpunk 2077 UI, Liquid Glass UI Kits.

---

## 5. Negocio

### 5 líneas de servicio
1. **PARTNER** — recurrente mensual (insignia: Digital OS) · Cyan
2. **CONSULTORÍAS** — pago único/proyecto · Violeta
3. **CURSOS** — productos digitales · Verde esmeralda
4. **CLUB** — membresía Partner Club · Magenta
5. **OTROS** — conferencias, alianzas, referidos · Ámbar

### Digital OS (servicio insignia)
$6M–$6.9M COP/mes. 3 módulos de 4 semanas c/u:
- **Content OS** (Mes 1) · violeta
- **Traffic OS** (Mes 2) · cyan
- **Sales OS** (Mes 3) · ámbar

Cada semana tiene: **Objetivo · Por qué esta semana · Qué trabajamos · Entregable.**
El servicio se cobra y se mide **por semana** (ciclo de 12 semanas ≈ 3 meses).

---

## 6. Las 18 pantallas

Cada `.dc.html` es la especificación visual. Reconstruir en React/Tailwind extrayendo estructura, medidas y textos exactos.

### Capa CLIENTE (sidebar 240px)
Menú: Home · Ruta Digital OS · Semana actual · SOP's · Sesiones · Entregables · Calendario · Cuenta · botón "Soporte WhatsApp". *(Ver §7 — "Biblioteca" se elimina del menú.)*

1. **Login** (`Login.dc.html`) — split cinematográfico: branding izq + card glass de acceso (correo + contraseña, **sin Google**). Starfield canvas + 2 auroras. Inputs "electrificados" en focus. **Login único con dos rutas: cliente → portal; equipo → GESTIÓN.**
2. **Home Cliente** (`Home Cliente.dc.html`) — consola de la semana. Consejo de Kenny completo + hero glass "¡Hey Mauricio! 👋 Estás en la Semana 2 de Content OS" + donut de progreso + 4 KPIs (módulo activo, próxima sesión, tareas, entregable) + checklist "Esta semana" + última sesión/SOP + ruta resumida (12 nodos).
3. **Ruta Digital OS** (`Ruta Digital OS.dc.html`) — hero + donut grande + 3 cards maestras (Content/Traffic/Sales OS) + timeline 12 semanas en 3 franjas con estados. Interconectada: el cliente ve exactamente en qué fase/semana va.
4. **Semana en detalle** (`Semana en detalle.dc.html`) — **⚠️ CAMBIO (§7): se convierte en un KANBAN del cliente** (Por hacer · En proceso · Hecho) con los accionables de esa semana. Al abrir una tarjeta: el accionable + cómo hacerlo + recurso personalizado descargable.
5. **SOP's** (`Mini-cursos.dc.html`) — biblioteca de 12 SOP's (Intro + SOP + Plantilla + Entregable) por módulo. **Desbloqueo progresivo** (§7). Hero + donut + filtros + SOP destacado + 3 franjas por módulo.
6. **Sesiones** (`Sesiones.dc.html`) — galería de grabaciones Meet + transcripción + **bitácora Gemini** (notas + decisiones). *(Ver §7: la grabación también se incrusta dentro de cada Entregable.)*
7. **Entregables** (`Entregables.dc.html`) — **núcleo del valor.** Todo el proceso personalizado del cliente vive aquí. Al abrir cada entregable: **video de la sesión + transcripción + documento** juntos. 3 franjas (entregado / en construcción / próximo). Nativo del portal, sin Notion/PDF suelto.
8. **Calendario + Cuenta** (`Calendario y Cuenta.dc.html`) — multi-page. Calendario: sesiones + entregables + deadlines, **sincronizado con Google Calendar**. Cuenta: tabs Datos / Equipo / Consejos (hub de videos) / Soporte / Configuración.

### Capa GESTIÓN (sidebar 240px)
Bloque GESTIÓN → bloque PORTAL CLIENTES (lista con "Ver como cliente").

9. **Comando Central** (`Comando Central.dc.html`) — "Buenos días, Kenny". 4 KPIs (agenda, tareas del equipo, facturación mes, utilidad) + agenda del día + Pin "Urgente Kenny" (rojo) + clientes activos + actividad reciente + ingresos por línea (donut).
10. **Kanban Unificado** (`Kanban.dc.html`) — 4 columnas (Por hacer · En curso · En revisión · Entregado), filtrable por cliente/módulo. Tareas tipadas por 6 acciones (Sesión/Entregable/Actividad/Revisión/Contenido/Interno). Panel lateral editable tipo Notion con **Delegar a K/K1–K4**.
11. **Clientes** (`Clientes.dc.html`) — cartera + KPIs + widget de proyección de facturación (hueco en octubre) + fichas + historial. Es la lista maestra → instancia por cliente.
12. **Ficha Cliente** (`Ficha Cliente.dc.html`) — expediente de Blindaje 360. Botón **"Ver como cliente"** (teletransporta al portal) + timeline 12 sem + salud + financiero + **Notas internas SOLO ADMIN** + equipo asignado + decisiones. Exportable como "carta de respaldo" del servicio.
13. **Calendario Unificado** (`Calendario Unificado.dc.html`) — mes de todos los clientes. 6 tipos de evento por color + alertas (conflictos, sesiones sin confirmar).
14. **Contactos / CRM** (`Contactos.dc.html`) — **Fase 1 funcional.** 247 contactos: Clientes activos / Ex-clientes / Prospectos / Miembros Club. Tabla + tipo + empresa + WhatsApp + "Requieren seguimiento". Única base de datos de contactos del negocio.
15. **Librería Maestra** (`Libreria Maestra.dc.html`) — catálogo central de SOP's/recursos por 7 áreas (Contenido/Tráfico/Venta/Operación/Estrategia/Visión/Finanzas). **Los SOP's nuevos SIEMPRE se crean aquí y se conectan automáticamente a todos los clientes** (§7).
16. **Finanzas** (`Finanzas.dc.html`) — **Fase 2.** Ver §7 para el recorte de alcance.
17. **Pipeline** (`Pipeline.dc.html`) — **Fase 2.** Ver §7 para el recorte de alcance.
18. **Content Studio** (por construir) — **NUEVO del video (§7).**

### Componente clave: "Consejo de Kenny"
Callout tipo Apple Tip, **amarillo `#facc15`**, ícono 💡, eyebrow "CONSEJO DE KENNY", "X min · Kenny Barrios", botón "Ver →". Videos cortos (~2 min) por pantalla explicando cómo usarla. En Home se muestra completo; en el resto colapsado a chip flotante (esquina inferior derecha) que reabre al hacer click.

### Vocabulario UI cerrado
CLIENTE: **Ver · Abrir · Descargar · Unirse · Continuar.** GESTIÓN añade: **Editar · Desbloquear · Delegar · Exportar.** *(⚠️ "Asignar" → "Desbloquear", §7.)*

---

## 7. ⚠️ Correcciones del video (aplicar SOBRE el blueprint)

Estas decisiones se tomaron en la reunión de definición y **tienen prioridad** sobre lo que digan los `.dc.html` o el README de `story_board/`:

1. **Una sola base de datos** para las dos caras (no dos DB separadas). Login único que enruta según rol.
2. **Eliminar "Biblioteca" del CLIENTE** (pantalla 8 vieja y "Biblioteca personal"): duplicaba los SOP's. Queda **solo SOP's**. La biblioteca de recursos = los SOP's.
3. **"Semana en detalle" → Kanban del cliente** (Por hacer · En proceso · Hecho). El cliente arrastra sus accionables de la semana. Idea validada por ambos en la reunión.
4. **SOP's con desbloqueo progresivo:** no se desbloquea un SOP si el cliente no vio el video/paso previo. El admin puede desbloquear manualmente si hace falta.
5. **Verbo "Asignar" → "Desbloquear"** en toda la app (el contenido ya está cargado para todos; el admin solo libera).
6. **Entregables es el núcleo:** cada entregable abre **video de sesión + transcripción + documento personalizado** juntos. Ahí vive todo el proceso de 12 semanas del cliente, no en PDFs sueltos ni en Notion. La grabación se muestra dentro del entregable (además de en Sesiones).
7. **Content Studio (pantalla nueva del CLIENTE):** tablero tipo Miro para líneas de contenido + **Content Calendar** exportable + **autopublicación** a redes con **cola de publicación**. Meta ya tiene app; **falta integración TikTok**. Reutilizar el módulo de autopublicación que Kenny ya tiene en otro proyecto (adaptar a multi-cliente).
8. **Google Calendar:** sincronización real vía API (bidireccional), no solo calendario interno.
9. **Equipo genérico:** delegar a **K1/K2/K3/K4 sin nombres personales**, todos desde la misma cuenta. **Por ahora sin accesos ni vistas separadas por miembro** (posible más adelante).
10. **Librería Maestra:** crear un SOP/recurso aquí lo activa automáticamente en la biblioteca de **todos** los clientes ("Actualizaciones"). Nunca se crea un SOP dentro del cliente individual.
11. **Módulo de creación/administración de clientes (PENDIENTE DE DISEÑO):** falta la pantalla donde el admin **crea el usuario-cliente**, lo **amarra** a su dashboard, le **desbloquea recursos** y le **envía el brief**. Concepto "Portal de clientes" desde donde se crea y se salta a "Ver como cliente". Definir antes del Sprint 06.
12. **Finanzas (recorte, Fase 2):** Kenny solo quiere ver **números grandes**: facturación, **utilidad = facturado − presupuesto**, y **flujo de caja proyectado a 90 días** (crítico, porque vende ciclos de 3 meses y necesita detectar huecos con anticipación). El equipo administrativo carga ingresos/egresos por cliente a diario (opción: cargar Excel con formato fijo **o** captura manual). **Eliminar "rentabilidad por cliente"** (todos pagan lo mismo). **Eliminar** el detalle diario de portales/auxiliares, "requiere atención" y "salud" en la vista de Kenny.
13. **Pipeline (recorte, Fase 2):** mantener oportunidades + meta de venta + deadline anti-hueco. **Eliminar "requiere tu atención" y "salud del pipeline".**
14. **Simplicidad ante todo:** regla de Kenny — "entre menos pasos y menos botones, mejor". No agregar UI que no pidió.

> Cuando un `.dc.html` contradiga esta sección, gana esta sección. Al recrear una pantalla afectada, deja un comentario `// CORRECCIÓN VIDEO §7.N` en el código.

---

## 8. Roadmap (3 fases · ~8–10 meses)

**No hay Fase 2 sin Fase 1 en producción estable.** Cada sprint entrega en **producción real** (no staging); Kenny y clientes usan lo construido y su feedback guía el siguiente sprint.

### Fase 01 — MVP Operativo (3–4 meses)
Kenny&Co opera sin Notion/Excel/Drive para el día a día. 9 pantallas Cliente + 7 Gestión + auth email + Meet/Gemini/WhatsApp + sistema K/K1–K4.

| Sprint | Pantallas | Duración |
|---|---|---|
| 01 | Login + Home Cliente + Ruta Digital OS | 3 sem |
| 02 | Semana en detalle **(Kanban)** + SOP's | 3 sem |
| 03 | Sesiones + Entregables | 3 sem |
| 04 | Calendario + Cuenta (Cliente) + **Content Studio** | 2–3 sem |
| 05 | Comando Central + Kanban Unificado (Gestión) | 3 sem |
| 06 | Cartera + Ficha Cliente + Calendario Unificado + **módulo crear cliente (§7.11)** | 3 sem |
| 07 | Contactos (CRM) + Librería Maestra | 2 sem |
| 08 | QA + refactor de simplicidad + testing con clientes reales | 2 sem |

> Nota: "Biblioteca personal" del Sprint 03 original queda **eliminada** (§7.2). Content Studio (§7.7) se suma al MVP en Sprint 04.

### Fase 02 — Inteligencia (+2 meses)
Finanzas (con recorte §7.12) + Pipeline (§7.13) + widget de proyección de facturación + exports a Excel para contabilidad. Objetivo: detectar huecos de facturación con 60 días de anticipación.

### Fase 03 — IA (+3 meses)
**Partner Bot** conversacional entrenado con SOP's + sesiones grabadas + conocimiento de Kenny. Consulta de transcripciones históricas, sugerencias proactivas, generación automática de Consejos de Kenny.

---

## 9. Reglas de trabajo

- **Español latinoamericano** en toda la UI. Términos tech universales en inglés (Kanban, Home, Dashboard, KPI, SOP). Tono warm-tech: cercano pero profesional.
- **Multi-tenant:** cada cliente ve solo su instancia; el admin ve todas + "Ver como cliente".
- **Datos mock primero, backend después.** Estados en vivo (donuts, barras de sobres, proyección de caja) deben recalcularse de verdad una vez haya datos.
- **Pixel-perfect:** respetar tokens, tipografía y espaciados del §4. No inventar estilos.
- **No portar `support.js`** ni copiar HTML de los `.dc.html` — son solo referencia visual.
- Ante cualquier duda de alcance, prevalece **§7 (correcciones del video)** y la **regla de simplicidad**.

## 10. Archivos de referencia
- `story_board/*.dc.html` — 18 mockups hi-fi (spec visual).
- `story_board/01-…05-*.html` — documento maestro (visión, sistema visual, cliente, gestión, roadmap/stack).
- `story_board/README.md` + `story_board/CLAUDE.md` — blueprint detallado original.
- `meeting/` — grabación de la reunión de definición y su transcripción/resumen (origen de §7).

---

## 11. Repositorio y flujo Git / PR

- **Remoto:** `https://github.com/duvanchat2/kenyia.git`
- **Rama base:** `main` (siempre desplegable; nada se mergea sin PR).
- **El trabajo avanza en PRs pequeños, uno por unidad entregable** (idealmente una pantalla o un sistema transversal). Un PR = un pedazo revisable y desplegable, alineado con los sprints del §8.

### Convención de ramas
`tipo/scope-corto` — ejemplos:
- `feat/login-cliente` · `feat/home-cliente` · `feat/kanban-semana`
- `chore/setup-nextjs` · `chore/design-tokens`
- `fix/…` · `refactor/…` · `docs/…`

### Commits (Conventional Commits)
`tipo(scope): descripción` en español. Ej: `feat(login): card glass de acceso con inputs electrificados`.
Tipos: `feat` · `fix` · `refactor` · `chore` · `docs` · `style` · `test`.

### PRs
- **Título:** mismo formato que el commit principal.
- **Cuerpo (plantilla):**
  - **Qué:** resumen del cambio.
  - **Sprint/pantalla:** referencia al §8 (ej. "Sprint 01 · Login").
  - **Correcciones §7 aplicadas:** listar los `§7.N` que toca, si aplica.
  - **Checklist:** tokens del §4 respetados · vocabulario UI §6 · datos mock · sin `support.js` portado · responsive.
  - **Cómo probar:** pasos para verificar en local.
- **Orden de merge:** respetar dependencias del roadmap (Sprint 01 antes que 02, etc.). No abrir PR de una pantalla cuyo scaffold/tokens aún no existan.

### Primer PR obligatorio
Antes de cualquier pantalla: **`chore/setup-nextjs`** — inicializa Next.js 15 + TS + Tailwind v4 + shadcn, extrae los design tokens del §4 a `tailwind.config`, configura fuentes (Satoshi/JetBrains/Space Mono) y `lucide-react`, crea `.gitignore`, y sube este `CLAUDE.md` + `story_board/` como referencia. Todo lo demás depende de este PR.
