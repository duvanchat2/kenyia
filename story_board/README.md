# Handoff: Partner Manager — Sistema operativo de Kenny&Co

## Overview
El **Partner Manager** es la plataforma web interna y de cliente de **Kenny&Co** (consultoría de estrategia digital de Kenny Barrios · @kennypartner). Tiene **dos capas**:
- **CLIENTE** (9 pantallas): el portal donde el dueño de empresa vive su servicio "Digital OS" (12 semanas guiadas).
- **GESTIÓN / ADMIN** (9 pantallas): la consola donde Kenny y su equipo operan la consultoría (clientes, tareas, calendario, librería, finanzas, pipeline, CRM).

Cliente de ejemplo en todos los mockups: **Blindaje 360 · Mauricio Corzo · Fundador**. Usuario admin: **Kenny Barrios · Founder**.

## Sobre los archivos de diseño
Los archivos `.dc.html` de este paquete son **referencias de diseño en HTML** — prototipos hi-fi que muestran el look final y el comportamiento pretendido, **no** código de producción para copiar tal cual. La tarea es **recrear estos diseños en un stack real**. Stack objetivo definido por el cliente: **Next.js + Tailwind CSS v4 + shadcn/ui + TypeScript**. Cada `.dc.html` es un componente web autocontenido (usa estilos inline y un runtime `support.js`); trátalos como especificación visual, no como fuente a importar.

> Nota técnica: los `.dc.html` se abren directo en el navegador para inspeccionarlos. Contienen la plantilla + una clase de lógica JS. Léelos para extraer estructura, medidas y textos exactos; reconstruye en React/Tailwind con los patrones del proyecto.

## Fidelidad
**Alta fidelidad (hi-fi).** Colores finales, tipografía, espaciados e interacciones definidos. Recrear pixel-perfect usando el design system del stack. No hay backend: login, base de datos, pagos, Meet, WhatsApp y Gemini son visuales/placeholder y deben implementarse de verdad.

---

## Sistema visual — "Sistema operativo cinematográfico"
Dark premium con glow selectivo. Liquid Glass + Sci-fi HUD, legible y operable. **Es identidad de marca — no hay light mode.**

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
| Magenta | `#ec4899` | Mentorías 1a1 / miembros Club / tipo de tarea "Contenido" |
| Dorado | `#eab308` | Área "Visión" (Librería) |
| Rojo coral | `#ef4444` | Urgente / crítico / vencido |
| Amarillo | `#facc15` | **EXCLUSIVO** del componente "Consejo de Kenny" |
| Blanco puro | `#ffffff` | Headers, KPIs, títulos |
| Gris cálido | `#a193b8` | Texto secundario |
| Gris texto tenue | `#6f6685` / `#8b82a0` | Metadatos, labels mono |

**Regla de oro:** cada color se usa SOLO en su función. Amarillo nunca fuera del Consejo de Kenny.

### Colores del equipo (avatares K/K1-K4)
- **K** (Kenny): gradient `#22d3ee → #a855f7`
- **K1** (Diseñador): `#a855f7 → #7c3aed`
- **K2** (Editor): `#10b981 → #059669`
- **K3** (Community): `#f59e0b → #d97706`
- **K4** (Comercial): `#ec4899 → #be185d`

### Tipografía
- **Display / Hero**: Satoshi Black (900) — CDN Fontshare
- **UI / títulos**: Satoshi Bold (700) / Medium (500)
- **Body**: Satoshi Regular (400)
- **Mono (labels, código, cifras)**: JetBrains Mono + Space Mono — Google Fonts
- Labels de sección: Space Mono uppercase, `letter-spacing: 0.1–0.2em`, 8.5–11px.

### Lenguaje visual
- **Glassmorphism** SOLO en cards hero del CLIENTE (Login, Home, Ruta, SOP's): `backdrop-filter: blur(16–24px)`, borde 1px translúcido, tinte del acento.
- **GESTIÓN**: dark sólido tipo Linear/Vercel, cero glass, densidad alta.
- **Corners HUD** (líneas en L en las 4 esquinas) en cards cinematográficas del CLIENTE.
- **Glow**: sombras de color (nunca negras). Ej: `box-shadow: 0 12px 30px -10px rgba(34,211,238,0.5)`.
- **Border-radius**: 8–9px (chips/botones), 11–14px (cards), 16–18px (heroes).
- **Barra de acento**: franja vertical 3px del color de la categoría en el borde izquierdo de cards.
- **Dots de estado** pulsantes (`@keyframes` de opacidad) en elementos activos.

### Densidad por zona
Hero moments (Login, Home Cliente, Ruta, SOP's) → glow alto. Trabajo operativo (Kanban, tablas, calendarios, GESTIÓN) → glow bajo, limpio.

---

## Componentes transversales

### Sidebar CLIENTE (240px)
Logo K&CO + wordmark → bloque de cliente (avatar B3, "Blindaje 360", "Mauricio Corzo · Fundador") → menú de 9 ítems (Home, Ruta Digital OS, Semana actual, SOP's, Sesiones, Entregables, Biblioteca, Calendario, Cuenta) → botón "Soporte WhatsApp" (verde lima) abajo. Ítem activo: texto cyan + fondo `rgba(34,211,238,0.08)` + barra izquierda cyan con glow.

### Sidebar GESTIÓN (240px)
Logo K&CO + badge "GESTIÓN · ADMIN" → bloque Kenny Barrios → ítem "Ver cartera completa · 15" → **bloque GESTIÓN** (Comando Central, Kanban, Calendario, Contactos, Librería Maestra, Finanzas [FASE 2], Pipeline [FASE 2], Partner Bot [FASE 3]) → **bloque PORTAL CLIENTES · 15** (lista de clientes con avatar + módulo·semana, "+10 clientes más") → Configuración, Cerrar sesión, "v1.0 · KENNY&CO OS". Badges de fase = placeholders no funcionales aún.

### Header (56px)
Breadcrumb en Space Mono (izq) · buscador (centro) · notificaciones con dot rojo + avatar (der).

### Consejo de Kenny (componente clave del CLIENTE)
Callout estilo Apple Tip, **amarillo `#facc15`**: fondo `rgba(250,204,21,0.08)`, barra izquierda 4px sólida, ícono 💡, eyebrow "CONSEJO DE KENNY", título ("Cómo usar tu…"), sub-info "X min · Kenny Barrios", botón "Ver →", X para cerrar.
- **Home Cliente**: se muestra completo (primera vista).
- **Resto de pantallas CLIENTE**: colapsado a **chip flotante** pill (esquina inferior derecha): 💡 + "Consejo · X min". Click reabre el componente completo arriba.

### Vocabulario UI cerrado (verbos estándar)
CLIENTE: **Ver · Abrir · Descargar · Unirse · Continuar**. GESTIÓN añade: **Editar · Asignar · Delegar · Exportar**. Respetar en toda la app.

---

## Las 18 pantallas

### CAPA CLIENTE
1. **Login** (`Login.dc.html`) — 1440×900. Split cinematográfico: izquierda branding KENNY&CO (Satoshi Black) + corners HUD; derecha card glass de acceso (correo + contraseña, sin Google). Starfield en canvas + 2 auroras (violeta arriba-izq, cyan abajo-der). Inputs "electrificados" en focus (glow cyan + subrayado gradient). Botón "Entrar" gradient cyan→violeta con glow.
2. **Home Cliente** (`Home Cliente.dc.html`) — Consola de la semana. Consejo completo + hero glass "¡Hey Mauricio Corzo! 👋" + donut 17% + 4 KPIs (módulo activo, próxima sesión, tareas 3/5, entregable) + checklist "Esta semana" + última sesión/SOP + ruta resumida de 12 nodos.
3. **Ruta Digital OS** (`Ruta Digital OS.dc.html`) — hero "Tu Digital OS" + donut grande + 3 cards maestras (Content OS violeta EN CURSO, Traffic OS cyan, Sales OS ámbar) + timeline 12 semanas en 3 franjas + cierre motivacional.
4. **Semana en detalle** (`Semana en detalle.dc.html`) — hero con corners HUD violeta + donut 45% + 4 chips de progreso + 3 columnas (Contexto / Tareas protagonista con checkboxes / SOP+Sesión) + Bitácora Gemini + nav entre semanas (S3 bloqueada).
5. **SOP's** (`Mini-cursos.dc.html`) — biblioteca de 12 SOP's (Intro+SOP+Plantilla+Entregable). Hero + donut 17% + filtros + SOP destacado + 3 franjas por módulo con estados (completado/en curso/bloqueado con fecha).
6. **Sesiones** (`Sesiones.dc.html`) — hero compacto + última sesión destacada (Bitácora Gemini, video 52:14, barra 33%) + 3 franjas de sesiones (grabadas/programadas).
7. **Entregables** (`Entregables.dc.html`) — hero compacto + entregable destacado con preview + 3 franjas (entregado/en construcción/próximo) + compendio final. Todo nativo del portal (sin Notion).
8. **Biblioteca** (`Biblioteca.dc.html`) — hero compacto + filtros dobles + "recursos de esta semana" + 4 franjas (Content/Traffic/Sales/Transversales) con ★rating.
9. **Calendario + Cuenta** (`Calendario y Cuenta.dc.html`) — **multi-page** (2 vistas conmutables desde el sidebar). Calendario: mes real julio 2025 + panel próximos/deadlines. Cuenta: tabs Datos/Equipo/Consejos (hub de 9 videos)/Soporte/Configuración.

### CAPA GESTIÓN
10. **Comando Central** (`Comando Central.dc.html`) — saludo + 4 KPIs (agenda, tareas, facturación $104M, utilidad) + agenda del día + Pin "Urgente Kenny" (rojo) + clientes activos + actividad reciente + ingresos por línea (donut).
11. **Kanban** (`Kanban.dc.html`) — 4 columnas (Por hacer/En curso/En revisión/Entregado). Tareas tipadas por **6 acciones**: Sesión (cyan), Entregable (lima), Actividad (violeta), Revisión (ámbar), Contenido (magenta), Interno (gris). **Panel lateral editable** estilo Notion (título, descripción, sub-tareas, detalles con Delegar a K/K1-K4, adjuntos, historial colapsable).
12. **Clientes** (`Clientes.dc.html`) — cartera. 4 KPIs (15 clientes, MRR $104M, utilidad proyectada $72M, terminan en 60d) + **widget de proyección de facturación** (line chart 4 meses con hueco en octubre) + 7 fichas + "Requiere atención" + historial.
13. **Ficha Cliente** (`Ficha Cliente.dc.html`) — expediente de Blindaje 360. Hero + botón **"Ver como cliente"** (crítico, teletransporta al portal) + estado Digital OS (timeline 12 sem) + próximos/actividad + salud del cliente + financiero + **Notas internas SOLO ADMIN** (amarillo/lock) + 4 accesos rápidos + equipo asignado + decisiones.
14. **Calendario Unificado** (`Calendario Unificado.dc.html`) — mes de todos los clientes. 6 tipos de evento por color + panel (próximos eventos + alertas con conflictos) + footer de métricas.
15. **Contactos / CRM** (`Contactos.dc.html`) — Fase 1 funcional. 4 KPIs + 4 tipos (Clientes activos/Ex-clientes/Prospectos/Miembros Club) + tabla de 10 + donut distribución (247) + "Requieren seguimiento".
16. **Librería Maestra** (`Libreria Maestra.dc.html`) — catálogo central. Buscador protagonista con sugerencias + **7 áreas de negocio** (Contenido/Tráfico/Venta/Operación/Estrategia/Visión/Finanzas) + filtros por tipo + grid por área + activos frescos + requieren revisión + panel (Composición donut + Próximos SOP's checklist).
17. **Finanzas** (`Finanzas.dc.html`) — Fase 2. 3 KPIs macro + facturación por cliente + **presupuesto por sobres** (clicables → panel lateral) + **Historial de movimientos** (libro contable) + **wizard "Registrar movimiento"** (modal) + flujo de caja 90 días + rentabilidad por cliente.
18. **Pipeline** (`Pipeline.dc.html`) — Fase 2. 3 KPIs (Pipeline $58M / Meta $40M / deadline 56d) + 5 servicios reales con precios + **Kanban de 5 etapas** (Prospecto→Contacto→Propuesta→Negociación→Cerrado) + "Requieren atención" + salud del pipeline.

---

## Negocio · Digital OS (servicio insignia)
$6M–$6.9M COP/mes. 3 módulos de 4 semanas: **Content OS** (violeta) → **Traffic OS** (cyan) → **Sales OS** (ámbar). Cada semana: Objetivo · Por qué esta semana · Qué trabajamos · Entregable. 5 líneas de servicio: Consultorías Digital OS (violeta), Partner Digital (cyan), Mentorías 1a1 (magenta), Cursos (verde), Conferencias (ámbar).

## Comportamiento a implementar de verdad (hoy es placeholder)
- Auth por correo + contraseña (Login).
- Base de datos: clientes, semanas, tareas, entregables, sesiones, movimientos financieros, contactos, pipeline.
- Integraciones: Google Meet (unirse/grabación), Google Calendar (sync), WhatsApp (soporte), Gemini (bitácoras/resúmenes de sesión), pasarela de pago COP (Bancolombia/transferencia).
- Multi-tenant: cada cliente ve solo su instancia; admin ve todos + "Ver como cliente".
- Estados en vivo: donuts de progreso, barras de sobres, proyección de flujo de caja recalculada al registrar movimientos.

## Assets
- Fuentes: Satoshi (Fontshare), JetBrains Mono + Space Mono (Google Fonts). Todos por CDN.
- Íconos: SVG inline estilo Lucide/Tabler, stroke 1.6–1.8px. Sin librería de íconos externa; reemplazar por `lucide-react` en el build.
- Sin imágenes raster: thumbnails de video y previews son placeholders con gradiente — reemplazar por medios reales.
- Emoji: usados con moderación (👋 🎉 🔥 ⚠); pueden mantenerse o sustituirse por íconos.

## Archivos incluidos
Las 18 pantallas `.dc.html` + `support.js` (runtime de los mockups, solo referencia — no portar) + este README + `CLAUDE.md` (memoria de proyecto con el blueprint completo).

## Cómo empezar con Claude Code
1. Abrir esta carpeta con Claude Code.
2. Pedirle: *"Lee el README.md y los .dc.html. Inicializa un proyecto Next.js + Tailwind + shadcn y recrea la pantalla Login pixel-perfect usando los tokens del README."*
3. Ir pantalla por pantalla (empezar por CLIENTE: Login → Home → Ruta…). Conectar datos mock primero, backend después.
4. Extraer los tokens de color/tipografía a `tailwind.config` y componentes shadcn base antes de escalar.
