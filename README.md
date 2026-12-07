# design-demo-acreditaciones

Demo navegable del módulo de **Acreditaciones** de Sports (suite-web-v2) para «Juegos Intercolegiados 2026», montada en el marco de demos de Naowee (`marco/`, motor 1.20.2). Corre sin backend; los datos son ficticios.

## Correr

```bash
npm run dev          # http://localhost:8770/  (otro puerto: PORT=8772 npm run dev)
```

Sirve el repo entero: el marco en `/` y la app en `/mobile/apps/acreditaciones/`. La raíz del repo redirige a `marco/` (para GitHub Pages).

## Qué muestra

- **Resumen de acreditaciones**, con las dos vistas del artefacto de Jorge: «datos de hoy» (`?vista=hoy`) y «todos los datos» (`?vista=todos`).
- Las demás pantallas del módulo (permisos, tipos, gestión, lista, evento, lotes, historial, validar, accesos) son el módulo React real compilado. Se llega a todas desde el menú y desde el panel → Vistas (`?ruta=/<módulo>/<pantalla>`).

## Cómo está armado

| Carpeta | Qué es |
|---|---|
| `marco/` | El marco (motor, portada, panel). `marco/proyectos/acreditaciones/proyecto.json` declara la app y sus vistas. **El motor no se edita aquí**: se actualiza con `update-motor`. |
| `mobile/apps/acreditaciones/` | La app. `index.html` fija el evento y traduce `?ruta=`; `assets/app.js` es el módulo compilado con un gateway simulado. |
| `assets/shell.*` | Menú lateral y encabezado con `nwt-sidebar` y `nwt-toolbar` (Stencil). |
| `assets/resumen.*` | Resumen en JS plano con tokens de foundations. |
| `assets/tokens.css` | Traductor de alias propios a `--naotech-*`. |
| `assets/vendor/` | Foundations 4.7.0, Stencil 4.8.0 y sdk-frontend-web 3.13.0 vendorizados. |
| `src/` | Fuente del bundle: contrato del gateway copiado de `suite-mf-accreditations/e2e/lib/gateway.mjs`. |

Qué es Stencil y qué sigue en React: `MIGRACION-SDK.md`.

## Recompilar el módulo

```bash
# en suite-mf-accreditations: NPM_TOKEN=$(gh auth token) npm install
SUITE_MF_ACCREDITATIONS=~/Naowee/suite-mf-accreditations npm run build
```

Sobrescribe `assets/app.js` y `app.css`; `shell.*` y `resumen.*` no se tocan.

## Pendiente

- Documentación en `marco/proyectos/acreditaciones/` (`docs/`, `casos/`, `CHANGELOG.md`): Fase 1 = Resumen (PROD-97), Fase 2 = módulo como contexto. Falta elegir A o B y las capturas (`npm run capturas`).
- Recargar una pantalla del módulo da 404 (el servidor no devuelve `index.html` en rutas profundas); entrar con `?ruta=` funciona.
- Roles: sin fuente en nao-docs; el proyecto va sin roles.
