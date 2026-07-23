# lib/data — Capa de datos multi-tenant

> Deriva de docs/PRD-00-FUNDACION.md §1. El CLAUDE.md raíz manda en conflictos.
> Ubicación final: `lib/data/CLAUDE.md` (se mueve ahí en el PR 01).

## Reglas
- **Una sola DB Postgres (Supabase)**, esquema compartido, `tenant_id` en toda tabla de datos de cliente (§7.1: una sola base para las dos capas). Nunca DB-por-cliente.
- **Tablas §1.2:** `tenants, users, programs, program_weeks, tenant_weeks, tasks, sops, tenant_sop_state, sessions, deliverables, events, contacts, content_items, advice_videos, activity_log`. Tablas y campos en inglés snake_case; UI en español.
- **IDs y fechas:** PK `id uuid`; `created_at`/`updated_at` en `timestamptz`; en mocks y tipos SIEMPRE strings ISO 8601 (`"2026-07-23T15:00:00-05:00"`). Prohibido `Date` serializado o formatos locales.
- **Aislamiento por RLS:** toda tabla con `tenant_id` tiene policy activa; `client` solo ve su tenant, `admin` ve todos. Ningún filtro por tenant vive solo en el frontend.
- **Interfaz única `lib/data/`:** los componentes JAMÁS importan de `lib/mock/` directo. Hoy la implementación es mock; después Supabase — mismo contrato, cero cambios en pantallas (§1.3). Mock = mismo shape que la fila de DB futura.
- **Migraciones:** todo cambio de esquema entra por Supabase CLI (`supabase/migrations/*.sql` en el repo, aplicadas en CI). Nunca cambios manuales en el dashboard.
- **Backups (Supabase self-hosted, Opción A):** `pg_dump` diario con retención local ≥7 días en el VPS + workflow de **n8n** que sube cada backup a Google Drive (o Backblaze B2 free) con retención externa ≥30 días y alerta si falla. El mismo workflow respalda los medios pesados. Regla: nunca el único respaldo dentro del mismo VPS; prueba de restauración antes de tener clientes reales.
- **Reparto de almacenamiento:** livianos (avatares, thumbnails, CSV) → Supabase Storage. Pesados (grabaciones, videos SOP/Consejos, plantillas) → VPS Hostinger con URL firmada por tenant. La tabla guarda SOLO la URL/key, nunca el binario.
- Correcciones aplicables: tareas con `assignee: 'K'|'K1'..'K4'|'client'` — K1–K4 no son cuentas (§7.9); `sops` son globales de la Librería Maestra, nunca por cliente (§7.10); desbloqueo en `tenant_sop_state` (§7.4).

## Snippets
```ts
// lib/data/index.ts — contrato único (mock hoy, Supabase después)
export interface DataSource {
  getTenantWeeks(tenantId: string): Promise<TenantWeek[]>;
  getTasks(tenantId: string, board: 'client' | 'admin'): Promise<Task[]>;
  getSopStates(tenantId: string): Promise<TenantSopState[]>;
}
export const data: DataSource = mockDataSource; // swap → supabaseDataSource sin tocar componentes
```
```ts
// lib/types.ts — mismo shape que la fila de DB (§1.3)
export interface Task {
  id: string;            // uuid
  tenant_id: string;
  week_id: string | null;
  title: string;
  type: 'sesion' | 'entregable' | 'actividad' | 'revision' | 'contenido' | 'interno';
  status: 'todo' | 'in_progress' | 'review' | 'done';
  assignee: 'K' | 'K1' | 'K2' | 'K3' | 'K4' | 'client'; // §7.9
  board: 'client' | 'admin';
  created_at: string;    // ISO 8601
}
```

## Checklist para PRs de esta área
- [ ] Tipos derivados del modelo §1.2 (no inventados); fechas string ISO 8601.
- [ ] Componentes consumen solo la interfaz `lib/data/`, nunca `lib/mock/` directo.
- [ ] Cambio de esquema → migración en `supabase/migrations/` (nunca dashboard).
- [ ] Toda tabla nueva con `tenant_id` incluye policy RLS + test (pgTAP).
- [ ] Medios pesados: solo URL/key en la tabla; binario en VPS con URL firmada.
- [ ] Tests Vitest de la lógica de datos + logging estructurado + errores tipados en el MISMO PR (DoD).
