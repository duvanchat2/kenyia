# tests — Estrategia de testing

> Deriva de docs/PRD-00-FUNDACION.md §5. El CLAUDE.md raíz manda en conflictos.
> Ubicación final: `tests/CLAUDE.md` (se mueve ahí en el PR 01).

## Reglas
- **Regla DoD (innegociable):** testing, logging estructurado y errores tipados van DENTRO del mismo PR de la feature. Ningún `feat/*` se mergea sin tests de su `lib/`. CI lo exige; el revisor solo VERIFICA presencia.
- **Vitest (unit):** `lib/` completo — progreso/donuts (calculados, no hardcodeados), desbloqueo progresivo (§7.4), cálculos de calendario, errores. Sin % obligatorio en UI pixel-perfect; sí cobertura en `lib/`.
- **Testing Library (componentes):** primitivas (GlowCard, Consejo de Kenny), Kanban con drag & drop (§7.3), franjas de estado.
- **Playwright (E2E), flujos críticos:** login por rol (§7.1), aislamiento entre tenants (cuando haya DB), desbloqueo SOP (§7.4), mover tarjeta Kanban (§7.3), "Ver como cliente". Smoke de navegación (8 rutas cliente + 7 gestión → 200) en cada PR.
- **pgTAP:** tests de policies RLS desde que exista DB — un cliente jamás lee filas de otro tenant ni las notas internas SOLO ADMIN.
- Nombres de tests en inglés; asserts sobre textos de UI en español (la UI es en español).

## Snippets
```ts
// lib/desbloqueo.test.ts — §7.4
it('keeps a SOP locked until the previous one is completed', () => {
  const states = computeSopStates(sops, { 'sop-1': 'done' });
  expect(states['sop-2'].status).toBe('unlocked');
  expect(states['sop-3'].status).toBe('locked');
});
```
```ts
// e2e/login.spec.ts — enrutamiento por rol (§7.1)
test('client lands on portal, admin lands on gestion', async ({ page }) => {
  await login(page, 'mauricio@blindaje360.co');
  await expect(page).toHaveURL(/\/home/);
  await login(page, 'kenny@kennyco.com');
  await expect(page).toHaveURL(/\/gestion/);
});
```

## Checklist para PRs de esta área
- [ ] El PR de feature trae sus tests unit de `lib/` (no hay PR de tests aparte).
- [ ] Lógica §7 tocada (desbloqueo §7.4, Kanban §7.3, impersonación) tiene test explícito.
- [ ] Smoke E2E de navegación sigue en verde (15 rutas → 200).
- [ ] Tabla nueva con `tenant_id` → test pgTAP de su policy RLS (cuando exista DB).
- [ ] Cálculos visibles (donuts, %) testeados como funciones puras, no hardcodeados.
