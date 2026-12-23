/* Casos de todas las historias: Resumen (PROD-97), parametrización, entrega, validación, auditoría y operador externo. Se entra por URL (?vista= / ?ruta=): el menú vive dentro de nwt-sidebar. */
window.CASOS = [
  {
    id: "HU-AC-01",
    titulo: "Leer el avance con los datos de hoy",
    plataforma: "web",
    grupo: "resumen",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?vista=hoy&rolCaso=gestor", body: "El Resumen abre en Juegos Intercolegiados 2026, con los datos que ya existen en la plataforma (opción A)." },
      { t: "note", sel: ".nws-summary__stats", body: "Los totales del evento: cuántas acreditaciones hay generadas, por revisar documentación y entregadas." },
      { t: "note", sel: ".rsa-leg", body: "La barra y la tabla usan tres estados: Entregadas, Generadas sin entregar y Por revisar documentación." },
      { t: "note", sel: ".nws-summary__table", body: "Cada deporte muestra cuántas generadas tiene, cuántas por revisar documentación y su avance de entrega." }
    ],
    falta: "Las cifras son de ejemplo. «Por revisar documentación» todavía no tiene dato real y las entregadas reales son 0."
  },
  {
    id: "HU-AC-04",
    titulo: "Recalcular el Resumen por rol",
    plataforma: "web",
    grupo: "resumen",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?vista=hoy&rolCaso=gestor", body: "El Resumen arranca en el total del evento." },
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
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?vista=hoy&rolCaso=gestor", body: "La tabla lista los deportes del evento." },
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
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?vista=todos&rolCaso=gestor", body: "Con todos los datos (opción B), el Resumen sigue a cada persona desde el cupo hasta el carné entregado." },
      { t: "note", sel: ".nws-summary__stats", body: "Los totales del recorrido: cupos, inscritos, por revisar documentación, listos sin acreditar, generadas, impresas y entregadas." },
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
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?vista=todos&rolCaso=gestor", body: "Los pendientes se separan por responsable." },
      { t: "note", sel: ".rsa-leg", body: "«Por revisar documentación» le toca a la delegación: falta documentación. «Listos sin acreditar» le toca a Naowee: falta emitir la acreditación." }
    ],
    falta: "La demo no muestra a quién se avisa ni cómo se pide."
  },
  {
    id: "HU-AC-06",
    titulo: "Descargar el informe",
    plataforma: "web",
    grupo: "resumen",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?vista=hoy&rolCaso=gestor", body: "El informe se lleva lo que se ve, con los filtros aplicados." },
      { t: "note", sel: "[data-dl]", body: "«Descargar informe» baja un CSV separado por «;» que abre bien en Excel; el nombre dice de qué vista salió." }
    ],
    falta: "No pulsa el botón: dispararía una descarga."
  },
  {
    id: "HU-AC-07",
    titulo: "Registrar a mano con foto validada",
    plataforma: "web",
    grupo: "entrega",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/habilitados", body: "Gestión de acreditables: aquí se registra a mano al personal del evento." },
      { t: "click", sel: "[data-nuevo]", body: "«Nuevo acreditado» abre el formulario del registro manual." },
      { t: "note", sel: ".ish-foto", body: "La foto es obligatoria. La plataforma la valida sola: JPG o PNG, hasta 5 MB, de frente y con lado mínimo de 300 px." },
      { t: "note", sel: "[data-crear]", body: "Mientras la foto esté por cargar o rechazada, «Crear» no envía el formulario." }
    ],
    falta: "No sube una foto: el recorrido no puede escoger un archivo. La validación es simulada en el navegador."
  },
  {
    id: "HU-AC-08",
    titulo: "Entregar, inactivar o reactivar con comentario",
    plataforma: "web",
    grupo: "entrega",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/acreditados", body: "La lista de acreditados trae las acciones masivas." },
      { t: "click", sel: "#ish-pantalla[data-id=\"acreditados\"] [data-amarca]", body: "Se marca una acreditación." },
      { t: "click", sel: "[data-acciones]", body: "«Acciones» muestra Marcar como entregadas, Inactivar y Reactivar." },
      { t: "click", sel: "[data-inactivar-sel]", body: "Inactivar abre el modal con el icono rojo de estado." },
      { t: "note", sel: "[data-coment]", body: "El comentario es opcional, de hasta 250 caracteres. Queda en la persona y en el lote." }
    ],
    falta: "No confirma la acción para no cambiar los datos de ejemplo."
  },
  {
    id: "HU-AC-09",
    titulo: "Registrar como operador externo",
    plataforma: "web",
    grupo: "externo",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=externo#/registros", body: "El operador externo registra a las personas de su delegación." },
      { t: "note", sel: "#ish-pantalla[data-id=\"registros\"] [data-nuevo]", body: "«Registrar acreditado» usa el formulario que le asignó el gestor, hasta llenar sus cupos." },
      { t: "click", sel: "[data-nuevo]", body: "Se abre «Registrar acreditado». Como este operador registra dos tipos, lo primero es elegir el tipo de persona." },
      { t: "select", sel: "[data-tipo-sel]", opcion: "Personal médico", body: "Elegimos «Personal médico» y aparece su formulario: datos básicos, especialidad, registro médico, foto y certificación laboral. Con «Voluntario» solo pediría la foto. Se puede cambiar de tipo cuando se quiera." },
      { t: "note", sel: ".ish-ext-form", body: "En la demo, un doble clic sobre «Registrar» llena el formulario con una persona de ejemplo." },
      { t: "note", sel: "[data-crear]", body: "«Registrar» se habilita al completar los campos obligatorios y la foto." }
    ],
    falta: "No llena el formulario: el doble clic de «Registrar» es un atajo de la demo."
  },
  {
    id: "HU-AC-10",
    titulo: "Eliminar un registro y liberar el cupo",
    plataforma: "web",
    grupo: "externo",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=externo#/registros", body: "La tabla de registros del operador externo." },
      { t: "note", sel: "#ish-pantalla[data-id=\"registros\"] .nws-access-permissions__header", body: "Aquí quedan las personas que registra. Cada fila trae un icono de eliminar mientras no la haya mandado a acreditar; antes de borrar, pide confirmación." },
      { t: "note", sel: ".ish-ext-cupos", body: "Eliminar devuelve el cupo a este contador. Si ya la mandó a acreditar, el icono sale deshabilitado y debe hablar con el coordinador." }
    ],
    falta: "El operador de ejemplo empieza sin registros: hay que registrar a alguien para ver el icono. No elimina nada para no cambiar los datos de ejemplo."
  },
  {
    id: "HU-AC-11",
    titulo: "Parametrizar que un usuario también se acredita",
    plataforma: "web",
    grupo: "parametrizacion",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/usuarios", body: "El gestor parametriza usuarios." },
      { t: "note", sel: "#ish-pantalla[data-id=\"usuarios\"] .nwt-datatable", body: "La lista de usuarios con su rol y estado." }
    ],
    falta: "El interruptor está en el paso «Acreditación» del modal de creación; el recorrido no abre el modal."
  },
  {
    id: "HU-AC-12",
    titulo: "Cargar mi foto desde Mi perfil",
    plataforma: "web",
    grupo: "entrega",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=externo#/miperfil", body: "«Mi perfil» del operador externo." },
      { t: "note", sel: ".ish-pf-nav", body: "El menú tiene «Perfil» y, en «Para acreditarme», «Mi foto» con un «1» mientras falte la foto." },
      { t: "note", sel: ".ish-foto", body: "Al subirla, la plataforma la valida; si cumple, la persona pasa sola a «Gestión de acreditables» y el campo se bloquea." }
    ],
    falta: "No sube una foto: el recorrido no puede escoger un archivo."
  },
  {
    id: "HU-AC-13",
    titulo: "Foto de gestor y operador desde Usuarios",
    plataforma: "web",
    grupo: "parametrizacion",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/usuarios", body: "Gestor y operador no tienen «Mi perfil» en el panel: su perfil se abre desde «Usuarios»." },
      { t: "note", sel: "#ish-pantalla[data-id=\"usuarios\"] .nwt-datatable", body: "Danna Arrieta es la gestora del evento y también se acredita." },
      { t: "click", sel: "[data-perfil][aria-label*=\"Danna\"]", body: "Abrimos su perfil." },
      { t: "note", sel: ".ish-pf-nav", body: "Como se acredita, su perfil suma «Foto» en «Para acreditarse», con un «1» mientras falte." },
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=operador#/usuarios", body: "Ahora como operador de acreditaciones, que también se acredita." },
      { t: "note", sel: ".ish-side.hydrated .ish-dotp", body: "Mientras le falte la foto, el ítem «Usuarios» del panel lleva un puntito rojo." }
    ],
    falta: "No carga la foto para no cambiar los datos de ejemplo."
  },
  {
    id: "HU-AC-14",
    titulo: "Mi perfil del validador",
    plataforma: "web",
    grupo: "validacion",
    steps: [
      { t: "goto", url: "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=validador#/perfilvalidador", body: "El validador ve su perfil con el mismo formato que los demás." },
      { t: "note", sel: ".ish-pf-nav", body: "Perfil y, como también se acredita, «Mi foto», con un «1» mientras falte." },
      { t: "note", sel: ".ish-pf-main", body: "Si le falta la foto, entra directo a «Mi foto»: sigue las mismas reglas que la del operador externo." },
      { t: "click", sel: "[data-mp-sec=\"perfil\"]", body: "Pasamos a «Perfil»." },
      { t: "note", sel: ".ish-pf-main", body: "Sus datos, con los servicios que valida. La app del celular está en «Escanear y validar»." }
    ],
    falta: ""
  },
  {
    "id": "HU-AC-15",
    "titulo": "Entrar al módulo y ver solo lo que mi rol permite",
    "plataforma": "web",
    "grupo": "parametrizacion",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?reset=1&rolCaso=gestor",
        "body": "Entramos como gestor, por primera vez al módulo."
      },
      {
        "t": "note",
        "sel": ".nws-event-entry__card",
        "body": "Primero se elige el evento: solo salen los que tienen acreditación configurada. El operador de acreditaciones entra directo si tiene uno solo; si tiene dos o más, elige aquí."
      },
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor",
        "body": "Ya dentro de Juegos Intercolegiados."
      },
      {
        "t": "note",
        "sel": ".ish-side.hydrated",
        "body": "El gestor ve todo: Parametrización, Entrega, Validaciones y Auditoría."
      },
      {
        "t": "note",
        "sel": "nwt-toolbar.hydrated .ish-user",
        "body": "El avatar solo dice quién está. El perfil se cambia en «Ver como» del marco: cada rol es una persona distinta y, al cambiarlo, la pantalla se actualiza a lo que ve ese rol."
      },
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=externo#/registros",
        "body": "El operador externo entra directo a su evento asignado, sin lista de eventos."
      },
      {
        "t": "note",
        "sel": ".ish-side.hydrated",
        "body": "Su menú solo trae Registros y Mi perfil."
      },
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=validador",
        "body": "El validador también entra directo a su evento."
      },
      {
        "t": "note",
        "sel": ".ish-side.hydrated",
        "body": "Y solo ve sus validaciones, la app para escanear y Mi perfil."
      }
    ],
    "falta": "Los nombres de los roles son provisionales."
  },
  {
    "id": "HU-AC-16",
    "titulo": "Crear y mantener los permisos de acceso: zonas y servicios",
    "plataforma": "web",
    "grupo": "parametrizacion",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/permisos",
        "body": "Abrimos «Permisos de acceso» en Parametrización."
      },
      {
        "t": "note",
        "sel": "#ish-pantalla[data-id=\"permisos\"] .nwt-tabs__list",
        "body": "Los permisos se dividen en dos pestañas con su conteo: Zonas y Servicios. Se busca por nombre, indicativo o etiqueta y se filtra por estado."
      },
      {
        "t": "note",
        "sel": ".ish-perms .nwt-datatable",
        "body": "Zonas: cada una lleva un indicativo o número único que aparece en la acreditación; no lleva ícono."
      },
      {
        "t": "click",
        "sel": "[data-menu]",
        "body": "Abrimos el menú de la primera fila."
      },
      {
        "t": "note",
        "sel": ".ish-menu",
        "body": "Editar o inactivar. Un permiso inactivo deja de ofrecerse al configurar tipos y usuarios."
      },
      {
        "t": "note",
        "sel": ".ish-perms",
        "body": "Aquí el permiso solo lleva sus etiquetas (desayuno, almuerzo, cena…). Cuántas veces se puede usar se define por tipo de acreditado, en «Tipos de acreditados»."
      },
      {
        "t": "click",
        "sel": "[data-nuevo]",
        "body": "Creamos una zona de ejemplo con «Agregar zona»."
      },
      {
        "t": "note",
        "sel": "[data-f=\"name\"]",
        "body": "El nombre es obligatorio y no se puede repetir."
      },
      {
        "t": "note",
        "sel": "[data-f=\"indicativo\"]",
        "body": "El indicativo o número también es obligatorio y único: aparece en la acreditación."
      }
    ],
    "falta": "No guarda la zona ni el servicio: los formularios piden teclear."
  },
  {
    "id": "HU-AC-17",
    "titulo": "Definir las categorías de acreditación",
    "plataforma": "web",
    "grupo": "parametrizacion",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/categorias",
        "body": "Abrimos «Categorías» en Parametrización."
      },
      {
        "t": "note",
        "sel": "#ish-pantalla[data-id=\"categorias\"] .nwt-datatable",
        "body": "Cada categoría es una organización (Comité Organizador, Ministerio del Deporte…) con sus siglas y un color: es la franja con siglas al pie de la acreditación. Muestra cuántos tipos la usan."
      },
      {
        "t": "click",
        "sel": "[data-nuevo]",
        "body": "Creamos una categoría de ejemplo."
      },
      {
        "t": "note",
        "sel": "[data-f=\"nombre\"]",
        "body": "Al escribir el nombre, las siglas se sugieren con la inicial de cada palabra."
      },
      {
        "t": "note",
        "sel": "[data-f=\"siglas\"]",
        "body": "Las siglas se pueden editar y deben ser únicas."
      },
      {
        "t": "note",
        "sel": "[data-f=\"colorTxt\"]",
        "body": "El color se escribe por nombre, por código hex o con la barra del círculo cromático."
      },
      {
        "t": "note",
        "sel": ".ish-cat-franja",
        "body": "La vista previa muestra la franja tal como saldrá en la acreditación."
      }
    ],
    "falta": "No guarda la categoría."
  },
  {
    "id": "HU-AC-18",
    "titulo": "Configurar los tipos de acreditados",
    "plataforma": "web",
    "grupo": "parametrizacion",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/tipos",
        "body": "Abrimos «Tipos de acreditados» en Parametrización."
      },
      {
        "t": "note",
        "sel": "#ish-pantalla[data-id=\"tipos\"] .nwt-datatable",
        "body": "Cada tipo tiene su padre (Personal de la delegación, Personal del evento o Personal Naowee), su categoría, sus permisos y cuántos de ellos llevan validación."
      },
      {
        "t": "note",
        "sel": ".ish-perms .nwt-datatable",
        "body": "Los tipos de la delegación llegan de inscripción como «Por configurar»: se editan para darles categoría y permisos; no se crean aquí."
      },
      {
        "t": "click",
        "sel": "[data-menu]",
        "body": "Abrimos el menú de una fila."
      },
      {
        "t": "note",
        "sel": ".ish-menu",
        "body": "Editar, o inactivar: un tipo inactivo no se ofrece al crear usuarios externos ni al acreditar."
      },
      {
        "t": "click",
        "sel": "[data-nuevo]",
        "body": "«Nuevo tipo de acreditado» crea un tipo del evento."
      },
      {
        "t": "note",
        "sel": "[data-nombre]",
        "body": "Se escribe el nombre del tipo de acreditado: es un campo abierto."
      },
      {
        "t": "note",
        "sel": "[data-cat]",
        "body": "La categoría es obligatoria: sale de las que se definieron en «Categorías»."
      },
      {
        "t": "click",
        "sel": "[data-ms=\"pm\"]",
        "body": "Ahora los permisos del tipo: al menos uno es obligatorio."
      },
      {
        "t": "click",
        "sel": "[data-opt=\"pm|21\"]",
        "body": "Elegimos un permiso: la zona «Área V.I.P»."
      },
      {
        "t": "click",
        "sel": "[data-opt=\"pm|23\"]",
        "body": "Y otro: «Área de alimentación y campo de entrenamiento»."
      },
      {
        "t": "click",
        "sel": ".ish-modal__t",
        "body": "Cerramos la lista. Debajo aparece un bloque de validación por cada permiso elegido."
      }
    ],
    "falta": "No guarda el tipo."
  },
  {
    "id": "HU-AC-19",
    "titulo": "Armar los formularios de registro",
    "plataforma": "web",
    "grupo": "parametrizacion",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/formularios",
        "body": "Abrimos «Formularios de registro» en Parametrización."
      },
      {
        "t": "note",
        "sel": "#ish-pantalla[data-id=\"formularios\"] .nwt-datatable",
        "body": "El catálogo con el tipo de acreditado de cada formulario (se filtra por tipo y por estado; uno viejo sin tipo sale «Sin tipo» y no se asigna hasta completarlo), el número de preguntas, la última modificación (con quién la hizo) y el estado: Borrador, Publicado o Inactivo. Se publica solo al asignarse a un operador externo (no hay botón «Publicar»), y se inactiva a mano o al vencer su vigencia."
      },
      {
        "t": "click",
        "sel": "[data-nuevo]",
        "body": "«Nuevo formulario» abre una vista de página, no un modal: constructor a la izquierda y vista previa en vivo a la derecha."
      },
      {
        "t": "note",
        "sel": "[data-f=\"nombre\"]",
        "body": "Ponemos el nombre. La vista previa lo muestra al instante."
      },
      {
        "t": "note",
        "sel": "[data-f=\"tipo\"]",
        "body": "Cada formulario es de un solo tipo de acreditado, y es obligatorio. Al crear el operador externo, cada fila solo ofrece los formularios de su tipo. Si el formulario ya tiene registros o está asignado, el tipo no se cambia."
      },
      {
        "t": "click",
        "sel": "[data-abrir-panel]",
        "body": "«Agregar pregunta» despliega los tres tipos: respuesta abierta, selector y archivo."
      },
      {
        "t": "click",
        "sel": "[data-addq=\"abierta\"]",
        "body": "Agregamos una respuesta abierta."
      },
      {
        "t": "note",
        "sel": "[data-q=\"0|texto\"]",
        "body": "Escribimos la pregunta. Cada una puede ser obligatoria u opcional, llevar subtítulo, reordenarse y colapsarse."
      },
      {
        "t": "note",
        "sel": ".ish-prev",
        "body": "La vista previa se puede expandir, ocultar y volver a abrir."
      },
      {
        "t": "click",
        "sel": "[data-abrir-panel]",
        "body": "Agregamos otra pregunta: un archivo."
      },
      {
        "t": "click",
        "sel": "[data-addq=\"archivo\"]",
        "body": "«Archivo» puede ser libre o un documento que el sistema reconozca."
      },
      {
        "t": "note",
        "sel": "[data-q$=\"|doc\"]",
        "body": "Elegimos «Documento de identidad». Los documentos preestablecidos (foto tipo documento, documento de identidad, certificado médico, carta o aval) le dicen al back qué documento llega. «Libre» deja un archivo cualquiera."
      },
      {
        "t": "note",
        "sel": ".ish-prev",
        "body": "Un formulario por tipo de persona. «Registro de voluntarios» pide los datos básicos y solo la foto del documento; «Registro de médicos» agrega especialidad, registro médico y la certificación laboral (PDF). Lo que pide cada tipo lo definen sus preguntas de archivo."
      },
      {
        "t": "note",
        "sel": ".ish-prev",
        "body": "El formulario se asigna después, al crear al operador externo (Usuarios): cada tipo lleva su cupo y uno de sus formularios, y un mismo operador puede tener varios. Un formulario es de un solo operador a la vez."
      },
      {
        "t": "note",
        "sel": ".ish-prev",
        "body": "Al guardar, el pop-up de confirmación pide la vigencia del enlace (no expira, o fechas de activación y cierre) y el formulario queda en borrador. Ya publicado, cada formulario tiene su propio enlace: quien lo abre entra directo a ese formulario y queda con su tipo, sin elegir, así no se inscribe en el que no es. Los registros de todos los tipos llegan juntos a la lista de revisión, cada uno con su tipo."
      }
    ],
    "falta": "No guarda el formulario."
  },
  {
    "id": "HU-AC-20",
    "titulo": "Crear usuarios del evento con su rol, sus tipos y sus cupos",
    "plataforma": "web",
    "grupo": "parametrizacion",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/usuarios",
        "body": "Abrimos «Usuarios» dentro del evento."
      },
      {
        "t": "note",
        "sel": "#ish-pantalla[data-id=\"usuarios\"] .nwt-datatable",
        "body": "Cada usuario tiene un rol (gestor, operador de acreditaciones, operador externo o validador), lo que puede hacer en este evento y su vigencia."
      },
      {
        "t": "click",
        "sel": "[data-nuevo]",
        "body": "«Nuevo usuario»: queda vinculado a este evento, sin elegirlo."
      },
      {
        "t": "note",
        "sel": "[data-f=\"correo\"]",
        "body": "Paso 1: se pide primero el correo, para verificarlo. Si la plataforma ya conoce a la persona (por ejemplo laura.gomez@correo.com), rellena sus datos y le envía una invitación en lugar de crear una cuenta nueva."
      }
    ],
    "falta": "No crea el usuario: el asistente pide teclear el correo y los datos."
  },
  {
    "id": "HU-AC-21",
    "titulo": "Ver y gestionar el perfil de un usuario",
    "plataforma": "web",
    "grupo": "parametrizacion",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/usuarios",
        "body": "La tabla de usuarios del evento."
      },
      {
        "t": "note",
        "sel": "#ish-pantalla[data-id=\"usuarios\"] .nwt-datatable",
        "body": "El gestor ve a todos los usuarios del evento; el operador de acreditaciones, a los externos y validadores. El ojo abre el perfil."
      },
      {
        "t": "click",
        "sel": "[data-perfil][aria-label*=\"Marcela\"]",
        "body": "Abrimos el perfil de Marcela Ríos, operadora externa de prensa."
      },
      {
        "t": "note",
        "sel": ".ish-pf-top",
        "body": "Arriba va quién es: su rol, su tipo de acreditado, su estado, el evento, la vigencia y el correo."
      },
      {
        "t": "note",
        "sel": ".ish-pf-main",
        "body": "«Perfil» junta en una sola pantalla los datos, el acceso y los permisos, como la matriz del formulario de usuarios."
      },
      {
        "t": "note",
        "sel": ".ish-pf-main .ish-ext-enl",
        "body": "Como es operadora externa, su perfil lista sus enlaces de registro, uno por formulario, con «Copiar»: el gestor también los comparte, por ejemplo en una página web."
      },
      {
        "t": "note",
        "sel": "[data-editar]",
        "body": "Un solo «Editar» vuelve campos los datos y casillas los permisos, ahí mismo."
      },
      {
        "t": "click",
        "sel": "[data-sec=\"gestion\"]",
        "body": "En el segundo grupo del menú va lo que hace en su cuenta: para un operador externo, «Registros»."
      },
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/usuarios",
        "body": "Volvemos a la lista para ver el perfil de un gestor."
      },
      {
        "t": "click",
        "sel": "[data-perfil][aria-label*=\"Danna\"]",
        "body": "Abrimos el perfil de Danna Arrieta, gestora."
      },
      {
        "t": "note",
        "sel": ".ish-pf-nav",
        "body": "Un gestor o un operador no tiene pestaña de equipo: a los demás los gestiona desde la tabla de usuarios. Solo tiene «Perfil» e «Historial»."
      }
    ],
    "falta": ""
  },
  {
    "id": "HU-AC-22",
    "titulo": "Generar lotes de carnés desde Gestión de acreditables",
    "plataforma": "web",
    "grupo": "entrega",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/habilitados",
        "body": "Abrimos «Gestión de acreditables» en Entrega."
      },
      {
        "t": "note",
        "sel": "#ish-pantalla[data-id=\"habilitados\"] .ish-grupo",
        "body": "Solo salen personas con todo listo: la delegación llega de inscripción y documentación aprobada; el personal del evento, por operador externo, formulario o registro manual. Sin documentos no aparece. Están agrupadas por delegación, deporte, categoría y rama, o por tipo y categoría."
      },
      {
        "t": "note",
        "sel": ".ish-fil",
        "body": "Se puede buscar por nombre, documento o correo, y con los filtros fijos por origen, tipo, delegación, deporte, categoría y rama. Al buscar, se abren los grupos con coincidencias; con el ícono de arriba de los grupos se colapsan o expanden todos."
      },
      {
        "t": "note",
        "sel": "[data-grupo^=\"E|Voluntario\"] .ish-grupo__t",
        "body": "Un grupo muy grande, como Voluntarios con 100 personas, se pagina por dentro, de 15 en 15, sin afectar a los demás grupos. La casilla del título marca solo las personas de esa página y lo marcado se conserva al cambiar de página; el lote lleva lo que esté marcado."
      },
      {
        "t": "note",
        "sel": "[data-grupo^=\"D|Magdalena\"] .ish-grupo__t",
        "body": "Cada grupo muestra cuántos están listos y cuántos faltan: hoy llegaron 3 de 12 y el lunes llega el resto. Se genera el lote de lo que ya está listo y se marca."
      },
      {
        "t": "note",
        "sel": "[data-lote^=\"D|Magdalena\"]",
        "body": "El botón «Generar lote» sale bloqueado y cuenta 0 hasta que marques a quién acreditar."
      },
      {
        "t": "click",
        "sel": "[data-grupo^=\"D|Magdalena\"] [data-marca-todos]",
        "body": "Marcamos a los de este grupo con la casilla del título; el botón ya cuenta y se habilita."
      },
      {
        "t": "click",
        "sel": "[data-lote^=\"D|Magdalena\"]",
        "body": "Generamos el lote de lo marcado."
      }
    ],
    "falta": "No confirma el lote para no cambiar los datos de ejemplo."
  },
  {
    "id": "HU-AC-23",
    "titulo": "Consultar los lotes de carnés y su trazabilidad",
    "plataforma": "web",
    "grupo": "entrega",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/lotesgen",
        "body": "Abrimos «Lotes de carnets» en Entrega."
      },
      {
        "t": "click",
        "sel": "#ish-pantalla[data-id=\"lotesgen\"] [data-abrir]",
        "body": "Abrimos el primer lote."
      },
      {
        "t": "note",
        "sel": ".ish-lote-grid",
        "body": "El lote muestra sus acreditaciones y la previsualización del carnet."
      },
      {
        "t": "click",
        "sel": "[data-dtab=\"traza\"]",
        "body": "Abrimos la pestaña Trazabilidad."
      },
      {
        "t": "note",
        "sel": ".ish-tl",
        "body": "Se ve la trazabilidad: quién lo generó, quién lo descargó y quién lo marcó como entregado, con fecha y hora."
      }
    ],
    "falta": "Para abrir el detalle usa el primer lote de ejemplo."
  },
  {
    "id": "HU-AC-24",
    "titulo": "Gestionar la lista de acreditados y actuar en bloque",
    "plataforma": "web",
    "grupo": "entrega",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/acreditados",
        "body": "Abrimos la «Lista de acreditados»."
      },
      {
        "t": "note",
        "sel": "#ish-pantalla[data-id=\"acreditados\"] .nwt-datatable",
        "body": "En la lista de acreditados los filtros están en el botón «Filtros», un panel que se despliega. Cada fila tiene su estado (Activa, Entregada o Inactiva) y un solo ícono, el perfil de acreditación: abre el perfil público de la persona (el mismo que se ve al escanear su QR), con el carnet. El número de lote es un enlace que abre el lote."
      },
      {
        "t": "click",
        "sel": "tbody tr:nth-of-type(1) [data-amarca]",
        "body": "Marcamos una acreditación; se pueden marcar varias o todas con la casilla del título."
      },
      {
        "t": "click",
        "sel": "tbody tr:nth-of-type(2) [data-amarca]",
        "body": "Y otra."
      },
      {
        "t": "click",
        "sel": "[data-acciones]",
        "body": "El botón «Acciones» trabaja sobre lo marcado."
      },
      {
        "t": "note",
        "sel": ".ish-acciones .ish-menu",
        "body": "Dos acciones en bloque: «Marcar como entregadas» e «Inactivar». Ambas piden confirmar y dejan quién y cuándo en el lote."
      },
      {
        "t": "click",
        "sel": "[data-entregar-sel]",
        "body": "Marcamos como entregadas."
      }
    ],
    "falta": "No confirma la acción para no cambiar los datos de ejemplo."
  },
  {
    "id": "HU-AC-25",
    "titulo": "Programar y generar los certificados de participación",
    "plataforma": "web",
    "grupo": "entrega",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/certgen",
        "body": "Abrimos «Certificados» en Entrega."
      },
      {
        "t": "note",
        "sel": ".ish-cert",
        "body": "Una sola vista: fechas de entrega, lotes de generación manual y certificados vigentes. Lo que cada rol puede hacer sale de su matriz en Usuarios."
      },
      {
        "t": "note",
        "sel": "[data-cfecha=\"general\"]",
        "body": "Con la fecha general, todas las personas del evento descargan su certificado desde su perfil ese día."
      },
      {
        "t": "note",
        "sel": "[data-cfecha=\"NAT\"]",
        "body": "Natación necesita los certificados antes: se le da otra fecha. Eso es una excepción de entrega, antes o después de la general."
      },
      {
        "t": "click",
        "sel": "[data-tab=\"lotes\"]",
        "body": "Hay deportes o personas que lo necesitan incluso antes de su fecha: ahí se genera a mano."
      },
      {
        "t": "note",
        "sel": ".ish-cert",
        "body": "Ojo: el botón «Certificado de participación» del perfil público de cada persona solo aparece cuando llega la fecha parametrizada aquí (la general o la de su deporte)."
      },
      {
        "t": "note",
        "sel": ".ish-cert .nwt-datatable",
        "body": "Queda el lote con quién lo generó, cuándo y su estado. Desde acá se descarga el lote completo; los certificados de cada persona están en «Certificados vigentes»."
      },
      {
        "t": "note",
        "sel": ".ish-cert .nwt-datatable",
        "body": "Cada lote deja quién lo generó y cuándo, y esa persona lo ve también en el historial de su perfil (recorrido 10)."
      }
    ],
    "falta": "Los PDF son de muestra: el diseño real del certificado queda para después."
  },
  {
    "id": "HU-AC-27",
    "titulo": "Escanear un carné y validar un servicio",
    "plataforma": "web",
    "grupo": "validacion",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=validador#/validador",
        "body": "La app del validador."
      },
      {
        "t": "note",
        "sel": ".ish-ph",
        "body": "La app abre directo la cámara, como el celular real. Abajo tiene tres pestañas: Mis validaciones, Escanear y Mi perfil."
      },
      {
        "t": "note",
        "sel": ".ish-val__p--roto",
        "body": "Entre los carnets de ejemplo hay uno con el QR dañado: al escanearlo, la app avisa «No se pudo leer el código QR» y deja reintentar."
      },
      {
        "t": "click",
        "sel": ".ish-val__p:not(.ish-val__p--roto)",
        "body": "Escaneamos el carnet de una persona."
      },
      {
        "t": "note",
        "sel": ".ish-vr-tj",
        "body": "El resultado es el mismo perfil que ve cualquiera al abrir el QR: foto, nombre, tipo de acreditado y vigencia. Debajo, solo lo que esa persona puede hacer Y que este validador tiene asignado."
      },
      {
        "t": "note",
        "sel": ".ish-vr-caja",
        "body": "Cada servicio muestra sus etiquetas (desayuno, almuerzo…) con su tope de uso y un botón «Validar». Si el tope ya se alcanzó, el botón desaparece y queda la etiqueta del motivo."
      },
      {
        "t": "note",
        "sel": ".ish-vr-flota",
        "body": "El botón naranja flotante, «Escanear otro carnet», vuelve a la cámara sin perder el lugar."
      },
      {
        "t": "click",
        "sel": "[data-ph-tab=\"lista\"]",
        "body": "En «Mis validaciones» queda lo que este validador hizo en el día."
      },
      {
        "t": "click",
        "sel": "[data-ph-tab=\"perfil\"]",
        "body": "«Mi perfil»: quién es el validador, su tipo de acreditado y los servicios que tiene asignados."
      },
      {
        "t": "note",
        "sel": ".ish-vp-caja",
        "body": "Son sus datos de acreditado: correo, documento, evento y vigencia del acceso."
      }
    ],
    "falta": "La cámara es una maqueta: el QR se lee con un carné de ejemplo."
  },
  {
    "id": "HU-AC-28",
    "titulo": "Consultar el control de accesos y descargar el reporte",
    "plataforma": "web",
    "grupo": "validacion",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/accesos",
        "body": "Abrimos «Control de accesos» en Validaciones."
      },
      {
        "t": "note",
        "sel": ".ish-af",
        "body": "Los mismos filtros de la app, en una fila: buscador, permiso, etiqueta y fecha."
      },
      {
        "t": "note",
        "sel": ".ish-perms .nwt-datatable",
        "body": "Cada lectura trae su ID, la persona, el servicio con su etiqueta, la fecha, los topes y quién validó. «Descargar reporte» baja un CSV con lo filtrado."
      }
    ],
    "falta": ""
  },
  {
    "id": "HU-AC-26",
    "titulo": "Consultar la auditoría del evento",
    "plataforma": "web",
    "grupo": "auditoria",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=gestor#/auditoria",
        "body": "Abrimos «Auditoría del evento»."
      },
      {
        "t": "note",
        "sel": ".ish-au-ks",
        "body": "Cuatro tarjetas de resumen: acreditaciones generadas, entregadas, inactivas y validaciones exitosas. Con filtros, las cifras pasan a ser las de lo que se ve en la tabla."
      },
      {
        "t": "note",
        "sel": ".ish-au .nwt-datatable",
        "body": "Cada fila es un movimiento: la persona (con su documento), la fuente (acreditación, entrega, registro, validación, certificados o usuarios), la acción, el lote, el detalle, quién lo hizo y cuándo."
      },
      {
        "t": "note",
        "sel": "[data-au-q]",
        "body": "Se busca por nombre o documento: salen todos los movimientos de esa persona, incluidas sus validaciones concedidas y denegadas."
      },
      {
        "t": "click",
        "sel": "[data-au-fil]",
        "body": "«Filtros» despliega el resto para no quitarle espacio a la tabla."
      },
      {
        "t": "note",
        "sel": ".ish-au-pan",
        "body": "Se filtra por fuente, autor, resultado (concedido o denegado), delegación, deporte, categoría, sexo y fecha."
      },
      {
        "t": "click",
        "sel": "[data-au-cal]",
        "body": "La fecha se elige con el date picker del SDK y permite un rango: primer clic el inicio, segundo el fin."
      },
      {
        "t": "click",
        "sel": "[data-au-pre=\"30\"]",
        "body": "También hay atajos: hoy, 7 días y 30 días."
      },
      {
        "t": "click",
        "sel": "[data-au-quitar]",
        "body": "«Limpiar» quita la búsqueda y los filtros."
      },
      {
        "t": "click",
        "sel": "[data-au-dl]",
        "body": "«Descargar reporte» baja la tabla tal como se ve: filtrada si hay filtros, completa si no."
      },
      {
        "t": "note",
        "sel": "[data-au-dl]",
        "body": "Es una sola acción: si la tabla está filtrada baja solo lo filtrado; si no, baja todo el evento. Sale en CSV. Ejemplo de uso: saber el estado de validación de un deportista de fútbol prejuvenil masculino de Atlántico, buscándolo por nombre o documento, o filtrando por delegación, deporte, categoría y sexo."
      }
    ],
    "falta": ""
  },
  {
    "id": "HU-AC-29",
    "titulo": "Compartir el enlace y revisar los documentos antes de acreditar",
    "plataforma": "web",
    "grupo": "externo",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=externo#/registros",
        "body": "Entramos como operador externo: solo ve «Registros»."
      },
      {
        "t": "note",
        "sel": ".ish-ext-vacio",
        "body": "Cuando entra por primera vez no hay nada: puede registrar a mano o compartir un enlace para que se registren ellos mismos."
      },
      {
        "t": "click",
        "sel": "[data-enlace]",
        "body": "Abrimos «Enlaces de registro»: el operador no genera enlaces, solo los copia."
      },
      {
        "t": "note",
        "sel": ".ish-ext-url",
        "body": "Un enlace por formulario, con «Copiar» dentro del campo: abre ese formulario sin iniciar sesión y la persona queda con su tipo, sin elegir. Llena sus datos, sube sus documentos y acepta la política de datos; HU-AC-30 muestra lo que ve ella."
      },
      {
        "t": "click",
        "sel": "#ish-modal-externo .nwt-modal__close",
        "body": "Cerramos."
      }
    ],
    "falta": "No aprueba ni envía a acreditar para no cambiar los datos de ejemplo."
  },
  {
    "id": "HU-AC-30",
    "titulo": "Registrarme desde el enlace como persona invitada",
    "plataforma": "web",
    "grupo": "externo",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/registro.html?t=demo&demo=1",
        "body": "El enlace público se abre sin iniciar sesión."
      },
      {
        "t": "note",
        "sel": "h1",
        "body": "El formulario es el que el gestor le asignó al operador: aquí, «Registro de voluntarios»."
      },
      {
        "t": "note",
        "sel": ".campos > :nth-child(1) input",
        "body": "Primer nombre."
      },
      {
        "t": "note",
        "sel": ".campos > :nth-child(3) input",
        "body": "Primer apellido. Los segundos nombres y apellidos son opcionales."
      },
      {
        "t": "note",
        "sel": ".campos > :nth-child(5) select",
        "body": "Tipo de documento."
      },
      {
        "t": "note",
        "sel": ".campos > :nth-child(6) input",
        "body": "Número de documento."
      },
      {
        "t": "note",
        "sel": ".campos > :nth-child(7) input",
        "body": "Fecha de nacimiento."
      },
      {
        "t": "note",
        "sel": ".campos > :nth-child(8)",
        "body": "El país va fijo: Colombia."
      },
      {
        "t": "note",
        "sel": ".campos > :nth-child(9) select",
        "body": "El departamento."
      },
      {
        "t": "note",
        "sel": ".campos > :nth-child(10) select",
        "body": "Y la ciudad, que sale según el departamento."
      },
      {
        "t": "note",
        "sel": "label.sub-b",
        "body": "Sube la foto tipo documento, con fondo blanco."
      }
    ],
    "falta": "No envía el registro: el formulario pide teclear y subir archivos."
  },
  {
    "id": "HU-AC-31",
    "titulo": "Respetar el tope de cupos del operador externo",
    "plataforma": "web",
    "grupo": "externo",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=externo#/registros",
        "body": "Entramos como operador externo con un tope de cupos."
      },
      {
        "t": "note",
        "sel": ".ish-ext-cupos",
        "body": "La card «Cupos de registro» muestra una barra por tipo. Un tipo que llega a su tope sale deshabilitado y el enlace de su formulario se cierra; con todos llenos se bloquea el registro a mano. Eliminar un registro libera el cupo de su tipo."
      }
    ],
    "falta": "No llena los cupos: hacerlo exige registrar a una persona con el formulario."
  },
  {
    "id": "HU-AC-32",
    "titulo": "Recibir notificaciones y completar Mi perfil como operador externo",
    "plataforma": "web",
    "grupo": "externo",
    "steps": [
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=externo#/registros",
        "body": "Entramos como operador externo."
      },
      {
        "t": "note",
        "sel": "nwt-toolbar.hydrated .ish-bell",
        "body": "La campana muestra cuántas notificaciones tiene sin leer."
      },
      {
        "t": "click",
        "sel": "nwt-toolbar.hydrated .ish-bell",
        "body": "Se abren: qué pasó, el detalle y cuándo."
      },
      {
        "t": "note",
        "sel": ".ish-avisos",
        "body": "Avisan, por ejemplo, que ya puede registrar gente, que cargó un documento, que registró a alguien o que completó sus cupos. «Marcar como leídas» limpia el contador."
      },
      {
        "t": "goto",
        "url": "../../../mobile/apps/acreditaciones/index.html?r=/delivery/enabled&rolCaso=externo#/miperfil",
        "body": "Y su «Mi perfil»: el operador externo también es una persona que se acredita."
      },
      {
        "t": "note",
        "sel": ".ish-pf-top",
        "body": "Mismo formato que el perfil de un usuario: quién es, su tipo de acreditado, el evento, la vigencia y el correo."
      },
      {
        "t": "note",
        "sel": ".ish-side.hydrated .ish-dotp",
        "body": "El puntito rojo avisa que le falta cargar su foto. Solo lo ven quienes, además de su rol, se parametrizaron como acreditados en «Usuarios» (gestor, validador y operador externo)."
      }
    ],
    "falta": ""
  }
];
