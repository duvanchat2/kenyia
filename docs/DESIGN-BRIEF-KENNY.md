# Brief de diseño — Kenny&Co (para Claude Design)

> Úsalo al diseñar o ajustar CUALQUIER pantalla del Partner Manager. Pégalo como contexto en Claude Design.
> Fuente de verdad: `CLAUDE.md` (§4 sistema visual, §6 pantallas, §7 correcciones). Si algo choca, gana el CLAUDE.md.

---

## 0. Regla de oro del proyecto
**Es una herramienta interna premium, dark-only, cinematográfica pero OPERABLE.** Entre menos pasos y menos botones, mejor (§7.14). No inventes estilos ni colores nuevos: todo sale del sistema §4.

## 1. Guardarraíles visuales (NO negociables)
- **Dark only.** Fondo cósmico `#050510`. NO existe light mode.
- **Paleta §4 exacta**, cada color SOLO en su función:
  Cyan `#22d3ee` (sistema/acciones/Traffic) · Violeta `#a855f7` (Content/Consultorías) · Ámbar `#f59e0b` (Sales/alertas) · Verde lima `#84cc16` (completado/cobrado) · Esmeralda `#10b981` (cursos/operación) · Magenta `#ec4899` (Club/mentorías) · Dorado `#eab308` (Visión/Librería) · Rojo coral `#ef4444` (crítico) · **Amarillo `#facc15` EXCLUSIVO del "Consejo de Kenny"** (nunca en otro lado).
- **Tipografía:** Satoshi (display/UI/body) · JetBrains Mono + Space Mono (labels, cifras). Labels de sección: Space Mono uppercase, tracking 0.1–0.2em, 8.5–11px.
- **Glassmorphism SOLO en heroes de CLIENTE** (Login, Home, Ruta, SOP's). GESTIÓN = dark sólido tipo Linear/Vercel, cero glass, densidad alta.
- **Glow de color, nunca sombras negras.** Corners HUD en cards cinematográficas del cliente. Barra de acento 3px a la izquierda por categoría. Radios: 8–9px chips/botones, 11–14px cards, 16–18px heroes.
- **Densidad:** heroes → glow alto; trabajo operativo (Kanban, tablas, calendarios, GESTIÓN) → glow bajo, limpio.

## 2. Vocabulario cerrado (§6)
CLIENTE: **Ver · Abrir · Descargar · Unirse · Continuar.** GESTIÓN añade: **Editar · Desbloquear · Delegar · Exportar.**
⚠️ Nunca uses **"Asignar"** → es **"Desbloquear"** (§7.5). Español latinoamericano, tono cercano pero profesional.

## 3. Usabilidad / buenas prácticas de frontend (que sea usable, no solo lindo)
- **Un foco por pantalla:** una acción principal clara; lo demás secundario.
- **Jerarquía visual:** tamaño/peso/color guían el ojo; no todo compite.
- **Los 4 estados SIEMPRE:** vacío (con guía de qué hacer), cargando (skeleton), error (mensaje en español, sin tecnicismos), éxito.
- **Feedback inmediato** a cada acción (hover, loading, confirmación). **Affordances claras:** lo clicable parece clicable.
- **Consistencia:** mismo patrón para lo mismo en toda la app (no reinventar por pantalla).
- **Accesibilidad base:** contraste suficiente sobre `#050510`, targets táctiles ≥40px, foco visible, jerarquía de headings.
- **Responsive:** pensar mobile además de desktop; nada de scroll horizontal.
- **Simplicidad (§7.14):** si una pantalla necesita explicación larga, sobra UI. Menos es más.

## 4. Correcciones vigentes que afectan el diseño (§7)
Login único (enruta por rol) · sin "Biblioteca" (solo SOP's) · "Semana en detalle" = Kanban · SOP's con desbloqueo progresivo · Entregables = video+transcripción+documento juntos · equipo genérico K1–K4 sin nombres · Librería Maestra propaga a todos los clientes.

## 5. Ficha de módulo (llena esto por CADA pantalla nueva o modificada)
Antes de bocetar, responde:
1. **Nombre y capa:** ¿CLIENTE o GESTIÓN?
2. **Objetivo:** ¿qué logra el usuario en 1 frase?
3. **¿Nueva, modifica o elimina?** Si modifica/elimina, ¿cuál reemplaza?
4. **Datos que muestra** (de dónde salen).
5. **Acciones** (usando el vocabulario §6).
6. **Color de categoría** que aplica (§4).
7. **Estados** vacío/carga/error/éxito.
8. **A qué PR/sprint afecta** (ver `docs/CRONOGRAMA.md`).

## 6. Gobernanza — IMPORTANTE
Todo módulo **agregado o quitado** debe:
1. Registrarse como nuevo punto **§7.N** en `CLAUDE.md` (con comentario `// CORRECCIÓN VIDEO/DISEÑO §7.N` cuando se codifique).
2. Ajustar `docs/PLAN-PRS.md` y `docs/CRONOGRAMA.md` (agregar/quitar/renumerar el PR afectado).
3. Entregarse con la **ficha de módulo (§5)** completa.

> Los cambios deben ser **ajustes acotados**, no rediseño abierto: el proyecto tiene meta de ~1 mes. Un cambio sin documentar rompe el plan.
