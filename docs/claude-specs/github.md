# .github — CI/CD y protección de rama

> Deriva de docs/PRD-00-FUNDACION.md §6. El CLAUDE.md raíz manda en conflictos.
> Ubicación final: `.github/CLAUDE.md` (se mueve ahí en el PR 01).

## Reglas
- **Workflow único `ci.yml`** en cada PR a `main`: `lint` (ESLint+Prettier) → `typecheck` (`tsc --noEmit`) → `test` (Vitest) → `build` (`next build`) → E2E smoke (Playwright). Orden estricto; falla temprano.
- **Branch protection:** nada se mergea con CI en rojo ni sin PR (§11 raíz). `main` siempre desplegable.
- **Deploy:** `main` → producción automática en el **VPS Hostinger** (Docker + Caddy/Nginx); el job construye la imagen y la publica vía SSH/registry. Cada sprint llega a producción real (§8 raíz).
- **Migraciones ANTES del deploy:** paso `supabase db push` contra el proyecto Supabase previo al deploy de la app — esquema y código avanzan juntos. Para cambios destructivos, patrón expand/contract (no romper la app en vuelo).
- **Checks extra:** `npm audit --audit-level=high` + **lint custom que FALLA si aparece "Asignar"** en `app/` o `components/` (§7.5: el verbo es "Desbloquear").
- El CI es el guardián del DoD: un `feat/*` sin tests de su `lib/` no pasa (paso que exige archivos `*.test.ts` junto a la lógica nueva).

## Snippets
```yaml
# .github/workflows/ci.yml (esqueleto)
jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run lint && npx tsc --noEmit
      - run: npm run test -- --run
      - run: npm run build
      - run: npx playwright test --grep @smoke
      - run: npm audit --audit-level=high
      - name: Vocabulario prohibido (§7.5)
        run: "! grep -rn 'Asignar' app/ components/"
  deploy:
    needs: ci
    if: github.ref == 'refs/heads/main'
    steps:
      - run: supabase db push        # migraciones ANTES del deploy
      - run: docker build -t partner-manager . # → push al VPS Hostinger (SSH/registry)
```

## Checklist para PRs de esta área
- [ ] Cambios al workflow mantienen el orden lint→typecheck→test→build→E2E.
- [ ] El paso de migraciones sigue ejecutándose ANTES del deploy.
- [ ] Grep "Asignar" activo sobre `app/` y `components/`.
- [ ] Secretos de deploy (SSH, Supabase) solo en GitHub Secrets, nunca en el YAML.
- [ ] Branch protection intacta; ningún job hace deploy desde ramas ≠ `main`.
