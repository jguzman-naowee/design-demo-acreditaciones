# Changelog · Acreditaciones

Generado desde `proyecto.json → cambios` con `npm run cambio`; no se edita a mano.

## Sin publicar

### Demo

- `CH-059` **Ajuste**: El enlace público ya no muestra hasta cuándo es válido, igual que «Enlaces de registro»; al crear un formulario, el aviso dice que queda en borrador hasta asignarlo a un operador externo, y «Sin asignar» usa el color de advertencia del SDK · **Dónde:** Enlace de registro · Parametrización › Formularios de registro · **Documentado en:** HU-AC-30, HU-AC-19 · 2026-12-18
- `CH-058` **Ajuste**: Formularios: al crearlos quedan en borrador y se publican solos cuando se asignan a un operador externo; documentado en el md, historias, flujos y vistas · **Dónde:** Formularios de registro · Usuarios · **Documentado en:** HU-AC-19 · 2026-12-18
- `CH-057` **Ajuste**: Enlaces de registro con diseño de lista y «Copiar» dentro del campo (pop-up y perfil), sin fechas de vigencia en la demo; el perfil permite agregar tipos y quitar los que no tienen registros; catálogo de formularios con columna «Sin asignar»; documentado en el md, historias, flujos, datos y vistas · **Dónde:** Registros › Enlaces de registro · Usuarios › Perfil · Formularios de registro · **Documentado en:** HU-AC-19 · 2026-12-18
- `CH-055` **Ajuste**: Enlace de registro: los desplegables del formulario toman del SDK la etiqueta, el foco, el error y el asterisco de obligatorio · **Dónde:** Enlace de registro · **Documentado en:** HU-AC-30 · 2026-12-17
- `CH-054` **Nuevo**: Formularios de registro con estado Borrador, Publicado o Inactivo: solo se publica si un operador externo lo tiene asignado; si no, una alerta lo avisa y sigue en borrador — Al crearlo queda en borrador y, si pierde a su operador, vuelve a borrador. Un operador no puede usar el mismo formulario para dos tipos, porque el enlace del formulario es el que dice el tipo. · **Dónde:** Parametrización › Formularios de registro · Usuarios · **Documentado en:** HU-AC-19, HU-AC-20 · 2026-12-17
- `CH-053` **Nuevo**: Enlace de registro por formulario: cada formulario publicado tiene su propio enlace, que abre directo ese formulario sin elegir tipo; lo copian el operador externo y el gestor, desde el perfil del operador — Pedido de Danna: elegir el tipo en el enlace producía inscripciones erradas, y el enlace también se publica en páginas web. Cuando un tipo llena su cupo se cierra el enlace de su formulario y los demás siguen abiertos. · **Dónde:** Registros › Enlaces de registro · Usuarios › Perfil · Enlace de registro · **Documentado en:** HU-AC-29, HU-AC-30, HU-AC-21 · 2026-12-17
- `CH-052` **Nuevo**: El operador externo registra varios tipos, cada uno con su cupo y su formulario: Voluntario (solo foto) y Personal médico (foto y certificación laboral) — Antes tenía un solo cupo y un solo formulario para todos sus tipos. A mano elige el tipo en «Registrar acreditado»; la revisión trae la columna «Tipo» y una barra de cupo por tipo. Voluntario es el mismo tipo de las 100 personas de ejemplo (MINDEP) y los dos llevan permisos de zona. · **Dónde:** Usuarios › Rol y permisos · Registros · **Documentado en:** HU-AC-20, HU-AC-09, HU-AC-31 · 2026-12-17
- `CH-051` **Ajuste**: Las 100 personas de ejemplo (Voluntario) muestran en su carné y en el validador las zonas de su tipo: alimentación y campo de entrenamiento, y transporte · **Dónde:** Entrega · Lotes y carnés · **Documentado en:** HU-AC-22 · 2026-12-17
- `CH-044` **Ajuste**: Al crear un usuario, doble clic sobre «Siguiente» rellena el paso con datos de prueba · **Dónde:** Usuarios › Nuevo usuario · **Documentado en:** HU-AC-20 · 2026-12-16
- `CH-039` **Arreglo**: La campana del operador externo muestra el número de notificaciones sin leer y su lista. · 2026-12-11 · código en GitHub: [3fa992e](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/3fa992e)
- `CH-038` **Arreglo**: Los recorridos del operador externo y del validador entran con su rol, sin importar el perfil elegido en «Ver como». — Antes corrían como gestor y mostraban otra pantalla (HU-AC-09, 10, 12, 14, 29 y 31). · 2026-12-11 · código en GitHub: [3fa992e](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/3fa992e)

### Documentación

- `CH-056` **Ajuste**: Historias, vistas, modelo de datos y resúmenes de roles explican el enlace por formulario, los estados del formulario y el caso de varios tipos; el enlace de registro es una entidad del modelo de datos · **Documentado en:** HU-AC-19, HU-AC-20, HU-AC-21, HU-AC-29, HU-AC-30, HU-AC-31 · 2026-12-17
- `CH-047` **Ajuste**: Historias: la HU-AC-12 (foto desde Mi perfil) ya no sale a la persona invitada; cada historia puede servir a varios roles · **Documentado en:** HU-AC-12 · 2026-12-17
- `CH-041` **Ajuste**: La documentación se divide en Parte 1 (Parametrización) y Parte 2 (Entrega y validación); el Resumen de avance cierra la Parte 2 — Los flujos se rehacen completos en dos archivos, con todas las historias y sus casos, y las historias sin rol pasan a tener uno · **Dónde:** Documentación › Parte 1 · Parte 2 · 2026-12-11
- `CH-040` **Arreglo**: Los 32 recorridos corren de punta a punta: cada paso espera su pantalla y resalta lo que describe. — Se rehicieron HU-AC-13, 14 y 15. HU-AC-18 elige zonas concretas, HU-AC-22 resalta los encabezados de grupo y HU-AC-30 la carga de la foto. · 2026-12-11 · código en GitHub: [f398a16](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/f398a16)

## v0.5.0 · 2026-12-10

### Documentación

- `CH-037` **Nuevo**: Historias de todo el módulo: 18 nuevas (HU-AC-15 a 32), de la entrada por rol a la auditoría, cada una con su recorrido — Escritas por Isa a partir de su informe «Historias y casos de uso»; suma el grupo «Auditoría del evento» · **Dónde:** Documentación › Fase 2 › Historias · **Documentado en:** HU-AC-15, HU-AC-16, HU-AC-17, HU-AC-18, HU-AC-19, HU-AC-20, HU-AC-21, HU-AC-22, HU-AC-23, HU-AC-24, HU-AC-25, HU-AC-26, HU-AC-27, HU-AC-28, HU-AC-29, HU-AC-30, HU-AC-31, HU-AC-32 · 2026-12-10 · código en GitHub: [bb7504b](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/bb7504b), [d103489](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/d103489)
- `CH-036` **Ajuste**: Sale la pestaña «Casos del módulo»: sus tres recorridos cortos quedan cubiertos por los de cada historia · **Dónde:** Documentación › Fase 2 · 2026-12-10 · código en GitHub: [d103489](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/d103489)
- `CH-035` **Ajuste**: Datos y reglas y Flujos enlazan las historias nuevas y suman las reglas del informe: paginado de 15, topes por etiqueta, enlace de 72 horas, «Enviar a acreditar» y certificados sin «Fallido» — Los usuarios quedan como de cada evento, según HU-AC-20 · **Dónde:** Documentación › Fase 2 › Datos y reglas · Flujos · 2026-12-10 · código en GitHub: [6b40cfe](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/6b40cfe)
- `CH-034` **Ajuste**: Superficie: Categorías, Formularios, Certificados y Auditoría con su ficha completa; Auditoría en su propio grupo · **Dónde:** Documentación › Fase 2 › Superficie · 2026-12-10 · código en GitHub: [944d1a2](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/944d1a2)

## v0.4.0 · 2026-12-10

### Demo

- `CH-030` **Ajuste**: El panel lista las pantallas del menú actual, cada una solo para los perfiles que la ven (suman Categorías, Formularios, Certificados y Auditoría; salen Acreditados del evento, Historial y Validar acceso); ninguna fuerza el perfil · **Dónde:** Panel › Pantallas · Documentación › Superficie · 2026-12-10 · código en GitHub: [c1a9cc0](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/c1a9cc0)
- `CH-026` **Arreglo**: Las pantallas propias ocupan todo el ancho bajo el encabezado; filas del Resumen a 16 px, fila de evento clicable entera y aviso de foto del gestor en su fila de Usuarios · **Dónde:** Shell · Resumen · Eventos · Usuarios · 2026-12-10 · código en GitHub: [9491c02](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/9491c02)
- `CH-025` **Ajuste**: El perfil se elige en «Ver como» del marco (gestor, operador, operador externo, persona invitada y validador); el avatar del encabezado queda solo informativo · **Dónde:** Ver como · Encabezado · 2026-12-10 · código en GitHub: [9491c02](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/9491c02)

### Documentación

- `CH-032` **Arreglo**: Capturas de la documentación regeneradas con la demo actual: 31, a resolución completa y en WebP, ya cargadas y sin animación a medias · **Dónde:** Documentación › Superficie y Flujos · 2026-12-10 · código en GitHub: [2b05ac1](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/2b05ac1)
- `CH-031` **Ajuste**: Datos y reglas pasa de 6 a 25 entidades: indicadores e informe del Resumen y todo el módulo, de permisos de acceso a auditoría; historias de un solo rol marcadas y Base técnica al día con los perfiles · **Dónde:** Documentación › Datos y reglas · Historias · Base técnica · 2026-12-10 · código en GitHub: [c1a9cc0](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/c1a9cc0)
- `CH-028` **Nuevo**: Mapa de roles en las dos fases y matriz de capacidades de los cinco perfiles, sacada de los permisos reales de la demo — Fase 1: quién mueve a la persona entre los estados del Resumen. Fase 2: quién hace qué en cada etapa del módulo, con su propia pestaña «Para qué existe». · **Dónde:** Documentación › Para qué existe · Roles · 2026-12-10 · código en GitHub: [c1a9cc0](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/c1a9cc0)
- `CH-024` **Ajuste**: La documentación vuelve a dos fases con su selector: Fase 1 «Resumen de avance» (PROD-97) y Fase 2 «Módulo de acreditaciones»; cada pestaña muestra solo lo de su fase — Las historias del refinamiento con Danna (HU-AC-07 a 14) quedan en la Fase 2 y los flujos se parten en uno por fase · **Dónde:** Documentación › Fase 1 · Fase 2 · 2026-12-10 · código en GitHub: [c1a9cc0](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/c1a9cc0)

## v0.3.1 · 2026-12-10

### Demo

- `CH-023` **Ajuste**: Se integra el PR #3 de Isa (documentación por casos, Gestión paginada, pantallas del módulo); el menú y el encabezado vuelven a ser nwt-sidebar y nwt-toolbar del SDK con la lógica de perfiles y permisos · **Dónde:** Shell · 2026-12-10 · código en GitHub: [40fba5a](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/40fba5a)

## v0.3.0 · 2026-12-09

### Demo

- `CH-020` **Ajuste**: Modales, menús, avisos, tablas y campos con los tokens del SDK foundations; Google Sans en toda la demo · **Dónde:** Estilos · 2026-12-09 · código en GitHub: [4aac123](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/4aac123), [d3485fe](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/d3485fe), [9193ebc](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/9193ebc)
- `CH-019` **Ajuste**: Resumen: «Por subsanar» pasa a «Por revisar documentación» y va antes de «Generadas»; se quita «Personal de misión»; columnas por rol centradas · **Dónde:** Resumen · **Documentado en:** HU-AC-01, HU-AC-03, HU-AC-04 · 2026-12-09 · código en GitHub: [696ead9](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/696ead9), [1538b05](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/1538b05), [1d19cb4](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/1d19cb4)
- `CH-018` **Nuevo**: «También se acredita en el evento» en Usuarios; Mi perfil con foto para operador externo y validador; foto de gestor y operador desde su perfil en Usuarios; puntito de aviso en el panel · **Dónde:** Usuarios · Mi perfil · **Documentado en:** HU-AC-11, HU-AC-12, HU-AC-13, HU-AC-14 · 2026-12-09 · código en GitHub: [bd27c70](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/bd27c70), [33e18eb](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/33e18eb), [cd374cd](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/cd374cd)
- `CH-017` **Nuevo**: El operador externo elimina registros para liberar el cupo, solo antes de mandarlos a acreditar; 20 cupos en el ejemplo y doble clic en «Registrar» para llenar el formulario · **Dónde:** Registros · **Documentado en:** HU-AC-09, HU-AC-10 · 2026-12-09 · código en GitHub: [bd27c70](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/bd27c70), [e09396d](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/e09396d), [49aec90](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/49aec90)
- `CH-016` **Nuevo**: Entregar, inactivar y reactivar con comentario opcional de 250 caracteres e icono de estado (verde con check, rojo con X) · **Dónde:** Lista de acreditados · **Documentado en:** HU-AC-08 · 2026-12-09 · código en GitHub: [bd27c70](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/bd27c70), [b0f893d](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/b0f893d), [3298e87](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/3298e87), [8fd4673](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/8fd4673)
- `CH-015` **Nuevo**: Nuevo acreditado: foto obligatoria que la plataforma valida sola (JPG o PNG, 5 MB, 300 px, de frente) · **Dónde:** Gestión de acreditables · **Documentado en:** HU-AC-07 · 2026-12-09 · código en GitHub: [bd27c70](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/bd27c70)

### Documentación

- `CH-022` **Nuevo**: Historias HU-AC-07 a HU-AC-14, fase 3 con flujos, datos y reglas, y casos guiados de los ajustes con Danna; el Resumen usa los nombres nuevos · **Dónde:** Documentación › Fase 3 · **Documentado en:** HU-AC-07, HU-AC-08, HU-AC-09, HU-AC-10, HU-AC-11, HU-AC-12, HU-AC-13, HU-AC-14 · 2026-12-09
- `CH-021` **Ajuste**: Los enlaces del panel abren la demo con el perfil (?rol=) y la pantalla (#/…) que piden · **Dónde:** Documentación · 2026-12-09

## v0.2.0 · 2026-12-07

### Demo

- `CH-013` **Arreglo**: Las previas de cada pantalla del módulo muestran su pantalla y no el Resumen · **Dónde:** proyecto.json · pantallas · 2026-12-07 · código en GitHub: [9019b5e](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/9019b5e)
- `CH-009` **Ajuste**: Resumen y menú afinados con el SDK: botón de descarga, títulos y parches documentados en MIGRACION-SDK.md · **Dónde:** Resumen · 2026-12-07 · código en GitHub: [3d88212](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/3d88212)
- `CH-008` **Nuevo**: El menú navega a todas las pantallas del módulo, cada una con su ícono · **Dónde:** Menú lateral · 2026-12-07 · código en GitHub: [3d88212](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/3d88212)

### Documentación

- `CH-014` **Nuevo**: Demo → SDK App: cómo pasa el Resumen al micro de acreditaciones y qué se queda en la demo · **Dónde:** Documentación · Demo → SDK App · 2026-12-07 · código en GitHub: [9019b5e](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/9019b5e)
- `CH-012` **Nuevo**: Casos guiados del Resumen y del módulo · **Dónde:** Documentación › Historias y Casos · 2026-12-07 · código en GitHub: [9019b5e](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/9019b5e)
- `CH-011` **Nuevo**: Documentación: superficie y flujo de las 9 pantallas del módulo, como contexto · **Dónde:** Documentación › Fase 2 · 2026-12-07 · código en GitHub: [9019b5e](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/9019b5e)
- `CH-010` **Nuevo**: Documentación: para qué existe, historias de PROD-97, superficie, flujo del avance, datos y base técnica · **Dónde:** Documentación › Fase 1 · **Documentado en:** HU-AC-01, HU-AC-02, HU-AC-03, HU-AC-04, HU-AC-05, HU-AC-06 · 2026-12-07 · código en GitHub: [9019b5e](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/9019b5e)

## v0.1.0 · 2026-12-07

### Demo

- `CH-007` **Arreglo**: El Resumen abre en la opción que pide el enlace (?vista=), aunque haya otra guardada · 2026-12-07 · código en GitHub: [5fa7219](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/5fa7219)
- `CH-006` **Ajuste**: Menú y encabezado con los componentes del SDK (Stencil y foundations) · **Dónde:** Menú y encabezado · 2026-12-07 · código en GitHub: [a8ab926](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/a8ab926), [7ce9615](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/7ce9615)
- `CH-005` **Nuevo**: Las 9 pantallas del módulo se abren desde el marco con su propio enlace · 2026-12-07 · código en GitHub: [989b1cb](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/989b1cb)
- `CH-004` **Nuevo**: Un solo evento, Juegos Intercolegiados 2026, con entrada directa al Resumen · 2026-12-07 · código en GitHub: [f8ef7ca](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/f8ef7ca), [fcaee2b](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/fcaee2b)
- `CH-003` **Nuevo**: Filtros por fase, delegación y rol, detalle por deporte e informe en CSV · **Documentado en:** HU-AC-04, HU-AC-05, HU-AC-06 · 2026-12-07 · código en GitHub: [b01209d](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/b01209d), [32ff613](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/32ff613)
- `CH-002` **Nuevo**: Resumen con todos los datos: del inscrito al carné entregado, con cupo y pendientes por responsable (opción B, cifras ilustrativas) · **Documentado en:** HU-AC-02, HU-AC-03 · 2026-12-07 · [abrir en la demo](../../../mobile/apps/acreditaciones/index.html?vista=todos) · código en GitHub: [32ff613](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/32ff613)
- `CH-001` **Nuevo**: Resumen con los datos de hoy: generadas, por subsanar y entregadas por deporte, rol y delegación (opción A) · **Documentado en:** HU-AC-01 · 2026-12-07 · [abrir en la demo](../../../mobile/apps/acreditaciones/index.html?vista=hoy) · código en GitHub: [b01209d](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/b01209d), [32ff613](https://github.com/jguzman-naowee/design-demo-acreditaciones/commit/32ff613)
