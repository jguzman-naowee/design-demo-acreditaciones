/* Casos del Resumen (PROD-97) y del módulo compilado. Se entra por URL (?vista= / ?ruta=): el menú vive dentro de nwt-sidebar. */
window.CASOS = [
  {
    id: "HU-AC-01",
    titulo: "Leer el avance con los datos de hoy",
    plataforma: "web",
    grupo: "resumen",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?vista=hoy", body: "El Resumen abre en Juegos Intercolegiados 2026, con los datos que ya existen en la plataforma (opción A)." },
      { t: "note", sel: ".nws-summary__stats", body: "Los totales del evento: cuántas acreditaciones hay generadas, por subsanar y entregadas." },
      { t: "note", sel: ".rsa-leg", body: "La barra y la tabla usan tres estados: Entregadas, Generadas sin entregar y Por subsanar." },
      { t: "note", sel: ".nws-summary__table", body: "Cada deporte muestra cuántas generadas tiene, cuántas por subsanar y su avance de entrega." }
    ],
    falta: "Las cifras son de ejemplo. «Por subsanar» todavía no tiene dato real y las entregadas reales son 0."
  },
  {
    id: "HU-AC-04",
    titulo: "Recalcular el Resumen por rol",
    plataforma: "web",
    grupo: "resumen",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?vista=hoy", body: "El Resumen arranca en el total del evento." },
      { t: "note", sel: "[data-f=\"fase\"]", body: "Fase y Delegación acotan todas las cifras. En Regional Atletismo la unidad pasa de deporte a prueba." },
      { t: "click", sel: "[data-dd=\"toggle\"]", body: "El filtro de rol separa a los deportistas del personal de apoyo." },
      { t: "click", sel: "[data-pick=\"ATHLETE\"]", body: "Al elegir Deportista, los totales y la tabla se recalculan solo para ese rol." },
      { t: "note", sel: ".nws-summary__table", body: "La tabla ahora cuenta solo deportistas." },
      { t: "click", sel: "[data-clear]", body: "«Limpiar filtros» vuelve al total." }
    ],
    falta: "Fase y Delegación son listas nativas: el recorrido las señala, pero no las cambia."
  },
  {
    id: "HU-AC-05",
    titulo: "Ver el detalle de un deporte",
    plataforma: "web",
    grupo: "resumen",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?vista=hoy", body: "La tabla lista los deportes del evento." },
      { t: "click", sel: "[data-open=\"Bádminton\"]", body: "Cada deporte se despliega con su avance por rol." },
      { t: "note", sel: ".nws-summary__detail", body: "El detalle reparte las acreditaciones del deporte entre sus roles." },
      { t: "click", sel: "[data-page=\"next\"]", body: "La tabla se pagina de a cinco deportes." }
    ],
    falta: "No recorre el buscador: pide teclear."
  },
  {
    id: "HU-AC-02",
    titulo: "Del inscrito al carné entregado",
    plataforma: "web",
    grupo: "resumen",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?vista=todos", body: "Con todos los datos (opción B), el Resumen sigue a cada persona desde el cupo hasta el carné entregado." },
      { t: "note", sel: ".nws-summary__stats", body: "Los totales del recorrido: cupos, inscritos, por subsanar, listos sin acreditar, generadas, impresas y entregadas." },
      { t: "note", sel: ".nws-summary__table", body: "Cada deporte muestra en qué paso se queda su gente." }
    ],
    falta: "Las cifras son ilustrativas: los indicadores y la tabla no cuadran entre sí. Necesita un servicio que todavía no existe."
  },
  {
    id: "HU-AC-03",
    titulo: "Quién destraba cada pendiente",
    plataforma: "web",
    grupo: "resumen",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?vista=todos", body: "Los pendientes se separan por responsable." },
      { t: "note", sel: ".rsa-leg", body: "«Por subsanar» le toca a la delegación: falta documentación. «Listos sin acreditar» le toca a Naowee: falta emitir la acreditación." }
    ],
    falta: "La demo no muestra a quién se avisa ni cómo se pide."
  },
  {
    id: "HU-AC-06",
    titulo: "Descargar el informe",
    plataforma: "web",
    grupo: "resumen",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?vista=hoy", body: "El informe se lleva lo que se ve, con los filtros aplicados." },
      { t: "note", sel: "[data-dl]", body: "«Descargar informe» baja un CSV separado por «;» que abre bien en Excel; el nombre dice de qué vista salió." }
    ],
    falta: "No pulsa el botón: dispararía una descarga."
  },
  {
    id: "MOD-01",
    titulo: "Parametrizar el evento",
    plataforma: "web",
    grupo: "modulo",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?ruta=/parametrization/access-permissions", body: "Primero se crean los permisos de acceso del evento." },
      { t: "note", sel: ".nws-access-permissions__header", body: "Catálogo de permisos de acceso: se agregan, se editan y se activan o inactivan." },
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?ruta=/parametrization/accredited-types", body: "Luego se definen los tipos de acreditado." },
      { t: "note", sel: ".nws-accredited-types__header", body: "Cada tipo lleva su vencimiento y sus validaciones." }
    ],
    falta: "Módulo compilado, sin historia de negocio en esta demo (PROD-92). No crea registros: los formularios piden teclear."
  },
  {
    id: "MOD-02",
    titulo: "Generar y consultar lotes de carnés",
    plataforma: "web",
    grupo: "modulo",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?ruta=/delivery/card-batches", body: "Los lotes reúnen los PDFs de carnets que el backend generó para el evento." },
      { t: "note", sel: ".nws-delivery__header", body: "Se filtran por tipo y se abren o descargan; los más recientes van primero." },
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?ruta=/delivery/accredited", body: "La lista de acreditados muestra a qué lote pertenece cada carné." }
    ],
    falta: "El orden del proceso no está escrito en ninguna fuente. No genera un lote nuevo."
  },
  {
    id: "MOD-03",
    titulo: "Validar el acceso en la puerta",
    plataforma: "web",
    grupo: "modulo",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?ruta=/validation/validate", body: "En la puerta se lee el carné y se consume el permiso." },
      { t: "note", sel: ".nws-access-validate__reader", body: "Se escanea el QR o se pega el código; la observación es opcional y queda en la lectura." },
      { t: "note", sel: ".nws-access-validate__logs", body: "Las lecturas registradas: el backend solo guarda las validaciones concedidas." }
    ],
    falta: "No lee un carné: el recorrido no puede teclear el código."
  }
];
