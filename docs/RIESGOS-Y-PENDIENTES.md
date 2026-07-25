# Riesgos y pendientes — Partner Manager (Kenny&Co)

> Complementa [CRONOGRAMA.md](CRONOGRAMA.md) y [PRD-00-FUNDACION.md](PRD-00-FUNDACION.md). Registro vivo de decisiones cerradas y pendientes con dueño y momento de resolución.
> Actualizado: 2026-07-25.

---

## Decisiones cerradas
| Tema | Decisión | Nota |
|---|---|---|
| DB/Auth | Supabase **self-hosted** (Opción A) en VPS Hostinger | ≥4 GB RAM; migrar a cloud = cambiar URL |
| Backups | `pg_dump` diario local ≥7d + **n8n** → Google Drive/B2 ≥30d | nunca único respaldo en el VPS; probar restauración |
| Emails transaccionales | **Brevo** | alta de cliente, reset de contraseña, envío de brief (§7.11) |
| Streaming de medios | **Bunny.net** (CDN/Stream) delante del VPS | evita saturar ancho de banda del VPS con grabaciones 1–2 GB; **exponer costo a Kenny** |
| Observabilidad | Sentry free tier | GlitchTip self-hosted queda como alternativa |
| Entornos | Se añade **staging** además de producción | ver cronograma PR 01b |
| Legal / datos | **Fuera de alcance** | herramienta interna de administración de Kenny, no venta a terceros; sin recolección pública de datos |

## Pendientes por lead time (arrancar trámites temprano)
| Pendiente | Por qué urge | Dueño | Cuándo |
|---|---|---|---|
| **WhatsApp Business API** (Meta) | aprobación de Meta tarda + costo | Kenny + Duván | discutir sobre la marcha; iniciar antes de S03 |
| **Google Calendar / Meet OAuth** | verificación de app de Google toma semanas | Duván | antes de Fase 2 (§7.8) |
| **Gemini API** | costo por transcripción a escala | Kenny | al integrar Sesiones (S03) |
| **Bunny.net alta + costo** | condiciona entregables/sesiones con video | Kenny (aprueba costo) | antes de S03 |

> Las integraciones de Meta/Google y sus detalles se **definen con Kenny durante el desarrollo**, no se bloquean ahora.

## Pendientes de diseño (wireframes)
| Pendiente | Bloquea | Cuándo |
|---|---|---|
| Módulo **crear cliente** (§7.11) | PR 22 (🔒 bloqueado) | sesión de diseño en S04–S05 |
| **Content Studio** (§7.7, sin `.dc.html`) | PR 15 | validar wireframe con Kenny antes de codificar |
| Otros ajustes de wireframe menores | — | sobre la marcha con Kenny |

## Riesgos técnicos / operativos
| Riesgo | Mitigación |
|---|---|
| VPS caído (single point of failure) | backups externos vía n8n + prueba de restauración + healthcheck/uptime monitor |
| Ancho de banda del VPS con video | Bunny.net como CDN (decisión cerrada) |
| Estimación optimista (26 PRs, muchos "L") | definir capacidad real del ejecutor (¿solo Duván?) + buffer 20–30% |
| Costos operativos mensuales sin sumar | VPS (≥4 GB) + Bunny + Brevo + Gemini + WhatsApp + pasarela COP → armar tabla y exponer a Kenny |
| Pasarela de pago COP no decidida | evaluar Wompi/Bold/PayU en Fase 2 (facturación) |

## Menores
- Accesibilidad: no priorizada en Fase 1; revisar en QA (PR 25).
- Fuente Satoshi: confirmar licencia Fontshare + fallback local (PR 01).
