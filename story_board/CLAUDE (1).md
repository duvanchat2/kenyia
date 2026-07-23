# Partner Manager — Sistema operativo de Kenny&Co

Consultoría de estrategia digital de Kenny Barrios (@kennypartner). Plataforma con DOS capas: **GESTIÓN** (equipo admin) y **CLIENTE** (dueño empresa + equipo).

Alcance del proyecto: **UI mockups estáticos de alta fidelidad**, una pantalla a la vez. Orden: capa CLIENTE → GESTIÓN → placeholders. Español latinoamericano (términos tech universales en inglés: Kanban, Home, Dashboard, KPI). Tono warm-tech, cercano pero profesional.

## Negocio: 5 líneas de servicio
1. **PARTNER** — recurrente mensual (insignia: Digital OS) · Cyan
2. **CONSULTORÍAS** — pago único/proyecto · Violeta
3. **CURSOS** — productos digitales · Verde esmeralda
4. **CLUB** — membresía Partner Club · Magenta
5. **OTROS** — conferencias, alianzas, referidos · Ámbar

**Digital OS** (insignia): 3 módulos de 4 semanas c/u ($6M COP/mes).
- Content OS (Mes 1) · violeta
- Traffic OS (Mes 2) · cyan
- Sales OS (Mes 3) · ámbar
Cada semana: Objetivo · Por qué esta semana · Qué trabajamos · Entregable.

## Capa GESTIÓN (admin)
1. Comando Central — agenda semana, tareas, facturación mes, utilidad, Pin "Urgente Kenny"
2. Kanban Unificado — Por hacer · En curso · En revisión · Entregado (filtrable por cliente/módulo)
3. Calendario Unificado — sesiones + entregables + deadlines
4. Clientes — lista maestra → instancia por cliente
5. Librería Maestra — mini-cursos (Intro + SOP + Plantilla + Entregable), asignables
Placeholders: 6. Finanzas (Fase 2) · 7. Pipeline Comercial (Fase 2) · 8. Partner Bot (Fase 3, "Próximamente")

## Capa CLIENTE
1. Home / Consola de la semana — módulo activo, próxima sesión, tareas, entregable
2. Ruta Digital OS — 12 semanas con estados (completada/en curso/próxima)
3. Semana en detalle — Objetivo, Por qué, Qué trabajamos, Tareas, Entregable, Sesión, Mini-curso
4. Mini-cursos asignados — 12, visibles desde día 1
5. Sesiones — grabación Meet + transcripción + bitácora Gemini
6. Entregables — 12 tarjetas con estado
7. Biblioteca personal
8. Calendario — sesiones, entregables, publicaciones
9. Cuenta / Equipo — datos, miembros, soporte WhatsApp

## Sistema visual — "Sistema operativo cinematográfico"
Dark premium con glow selectivo. Liquid Glass + Sci-fi HUD, legible y operable.

**Paleta:**
- Fondo cósmico `#050510`
- Superficie 1 (cards/sidebar) `#0d0d18`
- Superficie 2 (cards elevadas) `#151525`
- Cyan primario `#22d3ee`
- Violeta secundario `#a855f7`
- Ámbar cálido `#f59e0b`
- Verde lima `#84cc16` (éxito)
- Rojo coral `#ef4444` (urgencia)
- Blanco puro `#ffffff`
- Gris cálido `#a193b8`

**Codificación por línea:** PARTNER→Cyan · CONSULTORÍAS→Violeta · CURSOS→Verde esmeralda · CLUB→Magenta · OTROS→Ámbar

**Tipografía:** Display/Hero Satoshi Black · UI Satoshi Medium · Body Satoshi Regular · Mono JetBrains Mono

**Lenguaje visual:**
- Glassmorphism SOLO en cards hero (Login, Home Cliente, Ruta Digital OS, Mini-cursos): blur 20-30px, borde 1px translúcido, tinte del acento
- Resto: dark premium sólido tipo Linear/Vercel
- Glow linear en bordes (bottom border con gradient del color de acción)
- Corners tipo HUD/militar (esquinas marcadas) en cards hero
- Contraste blanco puro sobre negro cósmico en headers/KPIs

**Densidad por zona:** Hero moments (Login, Home Cliente, Ruta, Mini-cursos, Alertas) glow ALTO · Trabajo operativo (Kanban, tablas, calendarios, formularios) glow BAJO (limpio tipo Linear).

**Referentes:** Plane, Vercel dashboard, Cyberpunk 2077 UI, Liquid Glass UI Kits.

**Saludo ejemplo:** "Hola, [Nombre] 👋 · Estás en la Semana 2 de Content OS."

Nota: se pidió stack Next.js/Tailwind/shadcn, pero aquí entregamos mockups como Design Components (.dc.html) con estilos inline.
