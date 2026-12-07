# Migración de la demo al SDK (Stencil + foundations)

Rama `feat/marco-stencil`, 7-dic-2026. La demo pasó del marco viejo (`web/`, `mobile/`) al marco nuevo (`marco/`, motor 1.20.2) y su parte propia, el shell y el Resumen, a `sdk-stencil-components` y `sdk-frontend-foundations`.

## Qué es Stencil y qué sigue en React

| Parte | SDK | Nota |
|---|---|---|
| `assets/shell.*` (menú, encabezado) | **stencil** | `nwt-sidebar`, `nwt-toolbar`, `nwt-avatar`, `nwt-icon-button`, `nwt-popover` |
| `assets/resumen.*` | **foundations** (+ clases `nwt-*`) | Markup con clases, sin `<nwt-*>`: `countUp` lee el valor justo después del `innerHTML` y el Stencil renderiza asíncrono |
| `assets/app.js` (permisos, tipos, lotes, historial, validación…) | **react** (compilado) | No se puede reconstruir sin `NPM_TOKEN`. Declarado `sdk: "stencil"` en `proyecto.json` por decisión de Jorge; esta fila es la salvedad |

## Cómo se consume

Todo vendorizado en `mobile/apps/acreditaciones/assets/vendor/` (copia de `design-demo-inscripcion-numerica/shared/vendor`, ver su `VERSIONES.txt`): foundations 4.7.0, Stencil 4.8.0, sdk-frontend-web 3.13.0. Va dentro de la app porque ella resuelve sus rutas con `<base href>` dinámico y sirve igual suelta, en el marco y en Pages.

Orden en `index.html`: import map → foundations → Stencil → `sidebar*.css` y `app.css` (del bundle React) → `tokens.css` → `shell.css` → `resumen.css`. El import map es lo que hidrata los componentes (hueco 1 de inscripciones).

`assets/tokens.css` es el traductor: alias `--ish-*` a `--naotech-*`, sin literales.

## Cambio que conviene mirar

Se **borraron** `styles.css`, `components.css`, `icons.css` y `google-sans.css` de la app: eran un foundations más viejo (166 KB contra 192 KB de 4.7.0) y dos `components.css` en la misma página se pisan. **Las pantallas del bundle React (permisos, tipos, gestión, lista, lotes, historial, validar, accesos) ahora corren con foundations 4.7.0**: hay que recorrerlas.

## Huecos del SDK

Notas en `~/Naowee/design-ops/sdk-mejoras/` (ver `INDICE.md`): logout del sidebar, ítem deshabilitado, sidebar y toolbar fijos, geometría de stat-card, íconos faltantes, tokens de serie para gráficas, barra de progreso segmentada y fila expandible del datatable.

## Pendiente

- Controles nativos del Resumen (select, buscador, paginador, botones, dropdown) tienen equivalente Stencil; no se cambiaron por no poder probar eventos sin navegador.
- `.rsa-tip` podría ser `nwt-tooltip`.
- `assets/fonts/` quedó de la capa vieja; revisar si algo lo usa antes de borrarlo.
