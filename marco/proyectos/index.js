/* Generado por scripts/registrar.mjs: no editar a mano. */
window.DEMO = {
  "nombre": "Acreditaciones",
  "cliente": "Ministerio del Deporte",
  "iniciales": "A",
  "sdk": "stencil"
};
window.PROYECTOS = [
  {
    "id": "acreditaciones",
    "motor": 1,
    "nombre": "Acreditaciones",
    "fase": "Acreditaciones",
    "etiqueta": "Ministerio del Deporte",
    "roles": [
      {
        "id": "gestor",
        "etiqueta": "Gestor de acreditaciones",
        "ini": "GA",
        "desc": "Parametriza usuarios, permisos y tipos",
        "puede": [
          "resumen",
          "resumen-informe",
          "permisos-acceso",
          "categorias",
          "tipos",
          "formularios",
          "crear-equipo",
          "crear-externos",
          "matriz",
          "se-acredita",
          "ver-equipo",
          "registro-manual",
          "revisar-registros",
          "foto-propia",
          "generar-lotes",
          "entregar",
          "certificados-fechas",
          "certificados-descargar",
          "validar-puerta",
          "ver-accesos",
          "auditoria"
        ]
      },
      {
        "id": "operador",
        "etiqueta": "Operador de acreditaciones",
        "ini": "OA",
        "desc": "Entrega y gestiona operadores externos",
        "puede": [
          "resumen",
          "resumen-informe",
          "formularios",
          "crear-externos",
          "matriz",
          "ver-equipo",
          "registro-manual",
          "revisar-registros",
          "foto-propia",
          "generar-lotes",
          "entregar",
          "certificados-descargar",
          "validar-puerta",
          "ver-accesos"
        ]
      },
      {
        "id": "externo",
        "etiqueta": "Operador externo",
        "ini": "OE",
        "desc": "Registra acreditados de su delegación",
        "puede": [
          "registrar-su-gente",
          "enlace",
          "revisar-registros",
          "eliminar-registro",
          "foto-propia",
          "avisos"
        ]
      },
      {
        "id": "invitado",
        "etiqueta": "Persona invitada",
        "ini": "PI",
        "desc": "Se registra desde el enlace, sin iniciar sesión",
        "puede": [
          "registrarse-enlace"
        ]
      },
      {
        "id": "validador",
        "etiqueta": "Validador",
        "ini": "VA",
        "desc": "Escanea y valida accesos",
        "puede": [
          "foto-propia",
          "validar-puerta",
          "ver-accesos"
        ]
      }
    ],
    "capacidades": [
      {
        "id": "resumen",
        "etiqueta": "Ver el Resumen del evento (datos de hoy y todos los datos)",
        "grupo": "Resumen de avance",
        "origen": "HU-AC-01 · HU-AC-02"
      },
      {
        "id": "resumen-informe",
        "etiqueta": "Descargar el informe del Resumen",
        "grupo": "Resumen de avance",
        "origen": "HU-AC-06"
      },
      {
        "id": "permisos-acceso",
        "etiqueta": "Crear permisos de acceso: zonas y servicios, sedes y etiquetas",
        "grupo": "Parametrización",
        "origen": "Acta del 24-nov con Danna"
      },
      {
        "id": "categorias",
        "etiqueta": "Crear categorías: organización, siglas y color del carné",
        "grupo": "Parametrización",
        "origen": "Criterio de diseño"
      },
      {
        "id": "tipos",
        "etiqueta": "Configurar tipos de acreditado con sus permisos y topes",
        "grupo": "Parametrización",
        "origen": "Decisión del 26-nov con Danna",
        "desc": "Los de la delegación llegan de inscripción y se editan; los del evento y de Naowee se crean aquí."
      },
      {
        "id": "formularios",
        "etiqueta": "Crear formularios de registro",
        "grupo": "Parametrización",
        "origen": "Matriz de Usuarios · fila «Formularios de registro»"
      },
      {
        "id": "crear-equipo",
        "etiqueta": "Crear gestores, operadores y validadores",
        "grupo": "Usuarios",
        "origen": "Aclaración del 25-nov con Danna"
      },
      {
        "id": "crear-externos",
        "etiqueta": "Crear operadores externos con un cupo y un formulario por tipo",
        "grupo": "Usuarios",
        "origen": "Aclaración del 25-nov con Danna"
      },
      {
        "id": "matriz",
        "etiqueta": "Ajustar qué puede hacer cada usuario (el operador, solo a su equipo)",
        "grupo": "Usuarios",
        "origen": "Matriz de Usuarios",
        "desc": "El gestor, a todos; el operador, a su equipo."
      },
      {
        "id": "se-acredita",
        "etiqueta": "Marcar que un usuario también se acredita",
        "grupo": "Usuarios",
        "origen": "HU-AC-11"
      },
      {
        "id": "ver-equipo",
        "etiqueta": "Ver el perfil y la gestión de otros usuarios (el operador, solo su equipo)",
        "grupo": "Usuarios",
        "origen": "HU-AC-13",
        "desc": "El gestor ve a todos menos a otros gestores; el operador, a externos y validadores."
      },
      {
        "id": "registro-manual",
        "etiqueta": "Registrar a mano a una persona con foto validada",
        "grupo": "Registro",
        "origen": "HU-AC-07"
      },
      {
        "id": "registrar-su-gente",
        "etiqueta": "Registrar a su gente hasta llenar sus cupos",
        "grupo": "Registro",
        "origen": "HU-AC-09"
      },
      {
        "id": "enlace",
        "etiqueta": "Compartir el enlace de cada formulario para registros masivos",
        "grupo": "Registro",
        "origen": "HU-AC-09"
      },
      {
        "id": "registrarse-enlace",
        "etiqueta": "Registrarse con el enlace, sin iniciar sesión",
        "grupo": "Registro",
        "origen": "HU-AC-09"
      },
      {
        "id": "revisar-registros",
        "etiqueta": "Revisar documentos y mandar a acreditar (el externo, solo los suyos)",
        "grupo": "Registro",
        "origen": "HU-AC-09",
        "desc": "El externo, sus registros; gestor y operador abren los de cualquier externo."
      },
      {
        "id": "eliminar-registro",
        "etiqueta": "Eliminar un registro para liberar el cupo",
        "grupo": "Registro",
        "origen": "HU-AC-10"
      },
      {
        "id": "foto-propia",
        "etiqueta": "Cargar su propia foto, si también se acredita",
        "grupo": "Registro",
        "origen": "HU-AC-12 · HU-AC-13",
        "desc": "Solo si también se acredita. Externo y validador en «Mi perfil»; gestor y operador en su perfil de «Usuarios»."
      },
      {
        "id": "avisos",
        "etiqueta": "Recibir avisos en la campana",
        "grupo": "Registro",
        "origen": "Criterio de diseño"
      },
      {
        "id": "generar-lotes",
        "etiqueta": "Generar y descargar lotes de carnés",
        "grupo": "Entrega",
        "origen": "Matriz de Usuarios · fila «Generar acreditaciones»"
      },
      {
        "id": "entregar",
        "etiqueta": "Entregar, inactivar y reactivar con comentario",
        "grupo": "Entrega",
        "origen": "HU-AC-08"
      },
      {
        "id": "certificados-fechas",
        "etiqueta": "Fijar fechas y generar lotes de certificados",
        "grupo": "Entrega",
        "origen": "Matriz de Usuarios · fila «Certificados de participación»",
        "desc": "El operador lo tiene apagado de fábrica; el gestor se lo puede dar."
      },
      {
        "id": "certificados-descargar",
        "etiqueta": "Descargar certificados de participación",
        "grupo": "Entrega",
        "origen": "Matriz de Usuarios · fila «Certificados de participación»"
      },
      {
        "id": "validar-puerta",
        "etiqueta": "Escanear el carné y validar en la puerta",
        "grupo": "Validación",
        "origen": "HU-AC-14",
        "desc": "Solo los permisos que tiene quien valida y también la persona."
      },
      {
        "id": "ver-accesos",
        "etiqueta": "Consultar las validaciones (el validador, solo las suyas)",
        "grupo": "Validación",
        "origen": "HU-AC-14",
        "desc": "Gestor y operador ven todas; el validador, las suyas."
      },
      {
        "id": "auditoria",
        "etiqueta": "Consultar y descargar la auditoría del evento",
        "grupo": "Auditoría",
        "origen": "Criterio de diseño"
      }
    ],
    "apps": [
      {
        "id": "acreditaciones",
        "nombre": "Acreditaciones",
        "sdk": "stencil",
        "casos": "casos/acreditaciones.js",
        "web": {
          "inicio": "../../../mobile/apps/acreditaciones/index.html",
          "roles": [
            "gestor",
            "operador",
            "externo",
            "invitado",
            "validador"
          ],
          "rolInicial": "gestor"
        },
        "pantallas": [
          {
            "id": "hoy",
            "titulo": "Resumen · datos de hoy",
            "query": {
              "vista": "hoy"
            },
            "roles": [
              "gestor",
              "operador"
            ]
          },
          {
            "id": "todos",
            "titulo": "Resumen · todos los datos",
            "query": {
              "vista": "todos"
            },
            "roles": [
              "gestor",
              "operador"
            ]
          },
          {
            "id": "usuarios",
            "titulo": "Usuarios",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "gestor",
              "operador"
            ],
            "hash": "#/usuarios"
          },
          {
            "id": "permisos",
            "titulo": "Permisos de acceso",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "gestor"
            ],
            "hash": "#/permisos"
          },
          {
            "id": "categorias",
            "titulo": "Categorías",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "gestor"
            ],
            "hash": "#/categorias"
          },
          {
            "id": "tipos",
            "titulo": "Tipos de acreditados",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "gestor"
            ],
            "hash": "#/tipos"
          },
          {
            "id": "formularios",
            "titulo": "Formularios de registro",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "gestor",
              "operador"
            ],
            "hash": "#/formularios"
          },
          {
            "id": "gestion",
            "titulo": "Gestión de acreditables",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "gestor",
              "operador"
            ],
            "hash": "#/habilitados"
          },
          {
            "id": "lista",
            "titulo": "Lista de acreditados",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "gestor",
              "operador"
            ],
            "hash": "#/acreditados"
          },
          {
            "id": "lotes",
            "titulo": "Lotes de carnets",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "gestor",
              "operador"
            ],
            "hash": "#/lotesgen"
          },
          {
            "id": "certificados",
            "titulo": "Certificados",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "gestor",
              "operador"
            ],
            "hash": "#/certgen"
          },
          {
            "id": "auditoria",
            "titulo": "Auditoría del evento",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "gestor"
            ],
            "hash": "#/auditoria"
          },
          {
            "id": "accesos",
            "titulo": "Control de accesos",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "gestor",
              "operador",
              "validador"
            ],
            "hash": "#/accesos"
          },
          {
            "id": "escanear",
            "titulo": "Escanear y validar",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "gestor",
              "operador",
              "validador"
            ],
            "hash": "#/validador"
          },
          {
            "id": "registros",
            "titulo": "Registros del operador externo",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "externo"
            ],
            "hash": "#/registros"
          },
          {
            "id": "miperfil",
            "titulo": "Mi perfil del operador externo",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "externo"
            ],
            "hash": "#/miperfil"
          },
          {
            "id": "perfilvalidador",
            "titulo": "Mi perfil del validador",
            "query": {
              "r": "/delivery/enabled"
            },
            "roles": [
              "validador"
            ],
            "hash": "#/perfilvalidador"
          }
        ]
      }
    ],
    "docs": {
      "historias": "docs/historias.json",
      "vistas": "docs/vistas.json",
      "fases": [
        {
          "id": "f1",
          "nombre": "Parte 1",
          "actual": true,
          "titulo": "Parametrización",
          "pestanas": [
            {
              "id": "para",
              "etiqueta": "Para qué existe",
              "seccion": "para",
              "fuente": "docs/trabajos-modulo.json"
            },
            {
              "id": "historias",
              "etiqueta": "Historias",
              "seccion": "historias",
              "grupos": [
                "parametrizacion"
              ],
              "junta": [
                {
                  "seccion": "casos"
                }
              ]
            },
            {
              "id": "superficie",
              "etiqueta": "Superficie",
              "seccion": "superficie",
              "grupos": [
                "parametrizacion",
                "perfil"
              ]
            },
            {
              "id": "flujos",
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-parte-1.json"
            },
            {
              "id": "datos",
              "etiqueta": "Datos y reglas",
              "seccion": "datos",
              "fuente": "docs/datos.json",
              "grupos": [
                "parametrizacion",
                "perfil"
              ]
            },
            {
              "id": "tecnica",
              "etiqueta": "Base técnica",
              "seccion": "tecnica",
              "fuente": "docs/tecnica.json",
              "final": true
            },
            {
              "id": "sdk-app",
              "etiqueta": "Demo → SDK App",
              "url": "demo-sdk-app.html",
              "final": true,
              "transversal": true
            }
          ]
        },
        {
          "id": "f2",
          "nombre": "Parte 2",
          "titulo": "Entrega y validación",
          "pestanas": [
            {
              "id": "historias",
              "etiqueta": "Historias",
              "seccion": "historias",
              "grupos": [
                "entrega",
                "validacion",
                "externo",
                "auditoria",
                "resumen"
              ],
              "junta": [
                {
                  "seccion": "casos"
                }
              ]
            },
            {
              "id": "superficie",
              "etiqueta": "Superficie",
              "seccion": "superficie",
              "grupos": [
                "entrega",
                "validacion",
                "externo",
                "auditoria",
                "resumen"
              ]
            },
            {
              "id": "flujos",
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-parte-2.json"
            },
            {
              "id": "datos",
              "etiqueta": "Datos y reglas",
              "seccion": "datos",
              "fuente": "docs/datos.json",
              "grupos": [
                "externo",
                "gestion",
                "validacion",
                "auditoria",
                "resumen"
              ]
            },
            {
              "id": "tecnica",
              "etiqueta": "Base técnica",
              "seccion": "tecnica",
              "fuente": "docs/tecnica.json",
              "final": true
            },
            {
              "id": "sdk-app",
              "etiqueta": "Demo → SDK App",
              "url": "demo-sdk-app.html",
              "final": true,
              "transversal": true
            }
          ]
        }
      ]
    },
    "cambios": {
      "pendiente": [
        {
          "id": "CH-038",
          "tipo": "arreglo",
          "texto": "Los recorridos del operador externo y del validador entran con su rol, sin importar el perfil elegido en «Ver como».",
          "detalle": "Antes corrían como gestor y mostraban otra pantalla (HU-AC-09, 10, 12, 14, 29 y 31).",
          "fecha": "2026-12-11",
          "commits": [
            "3fa992e"
          ]
        },
        {
          "id": "CH-039",
          "tipo": "arreglo",
          "texto": "La campana del operador externo muestra el número de notificaciones sin leer y su lista.",
          "fecha": "2026-12-11",
          "commits": [
            "3fa992e"
          ]
        },
        {
          "id": "CH-040",
          "tipo": "arreglo",
          "texto": "Los 32 recorridos corren de punta a punta: cada paso espera su pantalla y resalta lo que describe.",
          "ambito": "documentacion",
          "detalle": "Se rehicieron HU-AC-13, 14 y 15. HU-AC-18 elige zonas concretas, HU-AC-22 resalta los encabezados de grupo y HU-AC-30 la carga de la foto.",
          "fecha": "2026-12-11",
          "commits": [
            "f398a16"
          ]
        },
        {
          "id": "CH-041",
          "tipo": "ajuste",
          "texto": "La documentación se divide en Parte 1 (Parametrización) y Parte 2 (Entrega y validación); el Resumen de avance cierra la Parte 2",
          "ambito": "documentacion",
          "detalle": "Los flujos se rehacen completos en dos archivos, con todas las historias y sus casos, y las historias sin rol pasan a tener uno",
          "donde": "Documentación › Parte 1 · Parte 2",
          "fecha": "2026-12-11"
        },
        {
          "id": "CH-044",
          "tipo": "ajuste",
          "texto": "Al crear un usuario, doble clic sobre «Siguiente» rellena el paso con datos de prueba",
          "ambito": "demo",
          "donde": "Usuarios › Nuevo usuario",
          "hu": [
            "HU-AC-20"
          ],
          "fecha": "2026-12-16"
        },
        {
          "id": "CH-047",
          "tipo": "ajuste",
          "texto": "Historias: la HU-AC-12 (foto desde Mi perfil) ya no sale a la persona invitada; cada historia puede servir a varios roles",
          "ambito": "documentacion",
          "hu": [
            "HU-AC-12"
          ],
          "fecha": "2026-12-17"
        },
        {
          "id": "CH-051",
          "tipo": "ajuste",
          "texto": "Las 100 personas de ejemplo (Voluntario) muestran en su carné y en el validador las zonas de su tipo: alimentación y campo de entrenamiento, y transporte",
          "ambito": "demo",
          "donde": "Entrega · Lotes y carnés",
          "hu": [
            "HU-AC-22"
          ],
          "fecha": "2026-12-17"
        },
        {
          "id": "CH-052",
          "tipo": "nuevo",
          "texto": "El operador externo registra varios tipos, cada uno con su cupo y su formulario: Voluntario (solo foto) y Personal médico (foto y certificación laboral)",
          "ambito": "demo",
          "detalle": "Antes tenía un solo cupo y un solo formulario para todos sus tipos. A mano elige el tipo en «Registrar acreditado»; la revisión trae la columna «Tipo» y una barra de cupo por tipo. Voluntario es el mismo tipo de las 100 personas de ejemplo (MINDEP) y los dos llevan permisos de zona.",
          "donde": "Usuarios › Rol y permisos · Registros",
          "hu": [
            "HU-AC-20",
            "HU-AC-09",
            "HU-AC-31"
          ],
          "fecha": "2026-12-17"
        },
        {
          "id": "CH-053",
          "tipo": "nuevo",
          "texto": "Enlace de registro por formulario: cada formulario publicado tiene su propio enlace, que abre directo ese formulario sin elegir tipo; lo copian el operador externo y el gestor, desde el perfil del operador",
          "ambito": "demo",
          "detalle": "Pedido de Danna: elegir el tipo en el enlace producía inscripciones erradas, y el enlace también se publica en páginas web. Cuando un tipo llena su cupo se cierra el enlace de su formulario y los demás siguen abiertos.",
          "donde": "Registros › Enlaces de registro · Usuarios › Perfil · Enlace de registro",
          "hu": [
            "HU-AC-29",
            "HU-AC-30",
            "HU-AC-21"
          ],
          "fecha": "2026-12-17"
        },
        {
          "id": "CH-054",
          "tipo": "nuevo",
          "texto": "Formularios de registro con estado Borrador, Publicado o Inactivo: solo se publica si un operador externo lo tiene asignado; si no, una alerta lo avisa y sigue en borrador",
          "ambito": "demo",
          "detalle": "Al crearlo queda en borrador y, si pierde a su operador, vuelve a borrador. Un operador no puede usar el mismo formulario para dos tipos, porque el enlace del formulario es el que dice el tipo.",
          "donde": "Parametrización › Formularios de registro · Usuarios",
          "hu": [
            "HU-AC-19",
            "HU-AC-20"
          ],
          "fecha": "2026-12-17"
        },
        {
          "id": "CH-055",
          "tipo": "ajuste",
          "texto": "Enlace de registro: los desplegables del formulario toman del SDK la etiqueta, el foco, el error y el asterisco de obligatorio",
          "ambito": "demo",
          "donde": "Enlace de registro",
          "hu": [
            "HU-AC-30"
          ],
          "fecha": "2026-12-17"
        },
        {
          "id": "CH-056",
          "tipo": "ajuste",
          "texto": "Historias, vistas, modelo de datos y resúmenes de roles explican el enlace por formulario, los estados del formulario y el caso de varios tipos; el enlace de registro es una entidad del modelo de datos",
          "ambito": "documentacion",
          "hu": [
            "HU-AC-19",
            "HU-AC-20",
            "HU-AC-21",
            "HU-AC-29",
            "HU-AC-30",
            "HU-AC-31"
          ],
          "fecha": "2026-12-17"
        },
        {
          "id": "CH-057",
          "tipo": "ajuste",
          "texto": "Enlaces de registro con diseño de lista y «Copiar» dentro del campo (pop-up y perfil), sin fechas de vigencia en la demo; el perfil permite agregar tipos y quitar los que no tienen registros; catálogo de formularios con columna «Sin asignar»; documentado en el md, historias, flujos, datos y vistas",
          "ambito": "demo",
          "donde": "Registros › Enlaces de registro · Usuarios › Perfil · Formularios de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-058",
          "tipo": "ajuste",
          "texto": "Formularios: al crearlos quedan en borrador y se publican solos cuando se asignan a un operador externo; documentado en el md, historias, flujos y vistas",
          "ambito": "demo",
          "donde": "Formularios de registro · Usuarios",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-059",
          "tipo": "ajuste",
          "texto": "El enlace público ya no muestra hasta cuándo es válido, igual que «Enlaces de registro»; al crear un formulario, el aviso dice que queda en borrador hasta asignarlo a un operador externo, y «Sin asignar» usa el color de advertencia del SDK",
          "ambito": "demo",
          "donde": "Enlace de registro · Parametrización › Formularios de registro",
          "hu": [
            "HU-AC-30",
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-060",
          "tipo": "nuevo",
          "texto": "Vigencia del enlace por formulario: selector «¿El enlace expira?» y, si expira, fecha de activación y de cierre; el enlace dice «Abre el…», «Recibiendo hasta el…» o «Cerrado el…», y la página de registro avisa si aún no abre o ya cerró; ya no se aplica el vencimiento fijo de 72 horas",
          "ambito": "demo",
          "donde": "Formularios de registro · Enlaces de registro · registro.html",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-061",
          "tipo": "ajuste",
          "texto": "Formularios: se quita «Publicar» / «Pasar a borrador» (se publican solos al asignarse a un operador); se inactivan a mano o al vencer su vigencia; la tabla del catálogo muestra la columna «Vigencia» con las fechas; documentado en md, historias, flujos, datos y vistas",
          "ambito": "demo",
          "donde": "Formularios de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-062",
          "tipo": "nuevo",
          "texto": "Pregunta predeterminada «Departamento y municipio» en el editor de formularios: trae los 32 departamentos y Bogotá con sus 1.122 municipios (DIVIPOLA); funciona en el enlace público y en «Registrar acreditado»; el listado de Colombia de los formularios de ejemplo también queda completo",
          "ambito": "demo",
          "donde": "Formularios de registro · registro.html · Registrar acreditado",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-063",
          "tipo": "ajuste",
          "texto": "Tabla de formularios: columnas de ancho fijo con ancho mínimo (en pantallas chicas se desplaza dentro de la tarjeta, sin cortar palabras) y acciones siempre visibles a la derecha",
          "ambito": "demo",
          "donde": "Formularios de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-064",
          "tipo": "ajuste",
          "texto": "Vigencia del enlace: se configura en el modal de confirmación al guardar el formulario (no en el editor), con avisos si faltan las fechas; documentado en md, historias, flujos, datos y vistas",
          "ambito": "demo",
          "donde": "Formularios de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-065",
          "tipo": "ajuste",
          "texto": "Modales de confirmación de formularios con componentes del SDK (nwt-confirmation-modal: ícono, título y mensaje) y sin la frase sobre «aún no abre / ya cerró» en la vigencia",
          "ambito": "demo",
          "donde": "Formularios de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-066",
          "tipo": "ajuste",
          "texto": "«Departamento y municipio» deja de ser una ficha aparte: se elige dentro de la pregunta Selector, en «Lista de opciones» (Opciones que yo defino / Departamento y municipio de Colombia), como el documento en Archivo; documentado",
          "ambito": "demo",
          "donde": "Formularios de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-067",
          "tipo": "ajuste",
          "texto": "Modales de confirmación de formularios: ícono informativo del SDK (info) y sin parpadeo al elegir en el desplegable de vigencia (solo se redibuja el bloque de vigencia, no todo el modal)",
          "ambito": "demo",
          "donde": "Formularios de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-068",
          "tipo": "ajuste",
          "texto": "Inactivar un formulario pide confirmación en un pop-up de alerta («¿Seguro que quieres inactivar…?», ícono de precaución del SDK y botón en tema negativo); activar sigue siendo directo",
          "ambito": "demo",
          "donde": "Formularios de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-069",
          "tipo": "ajuste",
          "texto": "Modal de guardar formulario sin ícono y sin la línea sobre «Vigencia del enlace»",
          "ambito": "demo",
          "donde": "Formularios de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-070",
          "tipo": "ajuste",
          "texto": "Vista del operador (y su perfil): cada enlace muestra la vigencia del formulario, «Vigencia: del dd/mm/aaaa al dd/mm/aaaa» o «sin vencimiento»",
          "ambito": "demo",
          "donde": "Enlaces de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-071",
          "tipo": "ajuste",
          "texto": "Registros del operador: la card «Cupos de registro» muestra, bajo la barra de cada tipo, la vigencia de su formulario (además de en «Enlaces de registro»)",
          "ambito": "demo",
          "donde": "Registros del operador",
          "hu": [
            "HU-AC-29"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-072",
          "tipo": "ajuste",
          "texto": "Registros del operador: la columna «Cupos de registro» queda angosta (280–360 px) en la tarjeta de resumen, en lugar de ocupar casi la mitad",
          "ambito": "demo",
          "donde": "Registros del operador",
          "hu": [
            "HU-AC-29"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-073",
          "tipo": "ajuste",
          "texto": "Registros del operador: la tarjeta de resumen es menos alta; los tipos de «Cupos de registro» van lado a lado y la vigencia en una línea corta («01/12/2026 – 31/01/2027»)",
          "ambito": "demo",
          "donde": "Registros del operador",
          "hu": [
            "HU-AC-29"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-074",
          "tipo": "ajuste",
          "texto": "Enlace de registro continuo: si el operador se inactiva el formulario vuelve a borrador y su enlace se ve caído; al asignarlo a otro operador este hereda el MISMO enlace (mismo código). Los registros ya recibidos se quedan con el operador anterior y los nuevos van al nuevo",
          "ambito": "demo",
          "donde": "Formularios y Enlaces de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-075",
          "tipo": "ajuste",
          "texto": "Tabla de formularios: las etiquetas de estado se ajustan al texto (ya no ocupan todo el ancho de la columna) y el encabezado «Estado» queda alineado con ellas",
          "ambito": "demo",
          "donde": "Formularios de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-076",
          "tipo": "ajuste",
          "texto": "El operador externo ya no genera enlaces (se quita «Generar enlaces nuevos»): solo copia y comparte. Los enlaces los crea el sistema al asignar el formulario y los mantiene el gestor: al editar y guardar un formulario, su enlace (mismo código) muestra la versión nueva",
          "ambito": "demo",
          "donde": "Enlaces de registro y Formularios de registro",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-077",
          "tipo": "ajuste",
          "texto": "Pop-ups de confirmación unificados con el patrón del SDK (NwtModal, como «Eliminar registro»): título y X arriba, cuerpo y pie a la derecha con Cancelar y el botón principal, sin ícono ni línea sombreada. Aplica a guardar/crear, duplicar e inactivar formulario y a las confirmaciones de Usuarios",
          "ambito": "demo",
          "donde": "Formularios de registro y Usuarios",
          "hu": [
            "HU-AC-19"
          ],
          "fecha": "2026-12-18"
        },
        {
          "id": "CH-078",
          "tipo": "ajuste",
          "texto": "Menú lateral fijo: ya no se va con el scroll de la página. Causa: el body del SDK es position:absolute con alto igual a la ventana; en el marco de la demo el body crece con el contenido",
          "ambito": "demo",
          "donde": "Marco de la demo (menú lateral)",
          "fecha": "2026-12-18"
        }
      ],
      "versiones": [
        {
          "version": "0.5.0",
          "fecha": "2026-12-10",
          "cambios": [
            {
              "id": "CH-034",
              "tipo": "ajuste",
              "texto": "Superficie: Categorías, Formularios, Certificados y Auditoría con su ficha completa; Auditoría en su propio grupo",
              "ambito": "documentacion",
              "donde": "Documentación › Fase 2 › Superficie",
              "fecha": "2026-12-10",
              "commits": [
                "944d1a2"
              ]
            },
            {
              "id": "CH-035",
              "tipo": "ajuste",
              "texto": "Datos y reglas y Flujos enlazan las historias nuevas y suman las reglas del informe: paginado de 15, topes por etiqueta, enlace de 72 horas, «Enviar a acreditar» y certificados sin «Fallido»",
              "ambito": "documentacion",
              "detalle": "Los usuarios quedan como de cada evento, según HU-AC-20",
              "donde": "Documentación › Fase 2 › Datos y reglas · Flujos",
              "fecha": "2026-12-10",
              "commits": [
                "6b40cfe"
              ]
            },
            {
              "id": "CH-036",
              "tipo": "ajuste",
              "texto": "Sale la pestaña «Casos del módulo»: sus tres recorridos cortos quedan cubiertos por los de cada historia",
              "ambito": "documentacion",
              "donde": "Documentación › Fase 2",
              "fecha": "2026-12-10",
              "commits": [
                "d103489"
              ]
            },
            {
              "id": "CH-037",
              "tipo": "nuevo",
              "texto": "Historias de todo el módulo: 18 nuevas (HU-AC-15 a 32), de la entrada por rol a la auditoría, cada una con su recorrido",
              "ambito": "documentacion",
              "detalle": "Escritas por Isa a partir de su informe «Historias y casos de uso»; suma el grupo «Auditoría del evento»",
              "donde": "Documentación › Fase 2 › Historias",
              "hu": [
                "HU-AC-15",
                "HU-AC-16",
                "HU-AC-17",
                "HU-AC-18",
                "HU-AC-19",
                "HU-AC-20",
                "HU-AC-21",
                "HU-AC-22",
                "HU-AC-23",
                "HU-AC-24",
                "HU-AC-25",
                "HU-AC-26",
                "HU-AC-27",
                "HU-AC-28",
                "HU-AC-29",
                "HU-AC-30",
                "HU-AC-31",
                "HU-AC-32"
              ],
              "fecha": "2026-12-10",
              "commits": [
                "bb7504b",
                "d103489"
              ]
            }
          ]
        },
        {
          "version": "0.4.0",
          "fecha": "2026-12-10",
          "cambios": [
            {
              "id": "CH-024",
              "tipo": "ajuste",
              "texto": "La documentación vuelve a dos fases con su selector: Fase 1 «Resumen de avance» (PROD-97) y Fase 2 «Módulo de acreditaciones»; cada pestaña muestra solo lo de su fase",
              "ambito": "documentacion",
              "detalle": "Las historias del refinamiento con Danna (HU-AC-07 a 14) quedan en la Fase 2 y los flujos se parten en uno por fase",
              "donde": "Documentación › Fase 1 · Fase 2",
              "fecha": "2026-12-10",
              "commits": [
                "c1a9cc0"
              ]
            },
            {
              "id": "CH-025",
              "tipo": "ajuste",
              "texto": "El perfil se elige en «Ver como» del marco (gestor, operador, operador externo, persona invitada y validador); el avatar del encabezado queda solo informativo",
              "donde": "Ver como · Encabezado",
              "fecha": "2026-12-10",
              "commits": [
                "9491c02"
              ]
            },
            {
              "id": "CH-026",
              "tipo": "arreglo",
              "texto": "Las pantallas propias ocupan todo el ancho bajo el encabezado; filas del Resumen a 16 px, fila de evento clicable entera y aviso de foto del gestor en su fila de Usuarios",
              "donde": "Shell · Resumen · Eventos · Usuarios",
              "fecha": "2026-12-10",
              "commits": [
                "9491c02"
              ]
            },
            {
              "id": "CH-028",
              "tipo": "nuevo",
              "texto": "Mapa de roles en las dos fases y matriz de capacidades de los cinco perfiles, sacada de los permisos reales de la demo",
              "ambito": "documentacion",
              "detalle": "Fase 1: quién mueve a la persona entre los estados del Resumen. Fase 2: quién hace qué en cada etapa del módulo, con su propia pestaña «Para qué existe».",
              "donde": "Documentación › Para qué existe · Roles",
              "fecha": "2026-12-10",
              "commits": [
                "c1a9cc0"
              ]
            },
            {
              "id": "CH-030",
              "tipo": "ajuste",
              "texto": "El panel lista las pantallas del menú actual, cada una solo para los perfiles que la ven (suman Categorías, Formularios, Certificados y Auditoría; salen Acreditados del evento, Historial y Validar acceso); ninguna fuerza el perfil",
              "donde": "Panel › Pantallas · Documentación › Superficie",
              "fecha": "2026-12-10",
              "commits": [
                "c1a9cc0"
              ]
            },
            {
              "id": "CH-031",
              "tipo": "ajuste",
              "texto": "Datos y reglas pasa de 6 a 25 entidades: indicadores e informe del Resumen y todo el módulo, de permisos de acceso a auditoría; historias de un solo rol marcadas y Base técnica al día con los perfiles",
              "ambito": "documentacion",
              "donde": "Documentación › Datos y reglas · Historias · Base técnica",
              "fecha": "2026-12-10",
              "commits": [
                "c1a9cc0"
              ]
            },
            {
              "id": "CH-032",
              "tipo": "arreglo",
              "texto": "Capturas de la documentación regeneradas con la demo actual: 31, a resolución completa y en WebP, ya cargadas y sin animación a medias",
              "ambito": "documentacion",
              "donde": "Documentación › Superficie y Flujos",
              "fecha": "2026-12-10",
              "commits": [
                "2b05ac1"
              ]
            }
          ]
        },
        {
          "version": "0.3.1",
          "fecha": "2026-12-10",
          "cambios": [
            {
              "id": "CH-023",
              "tipo": "ajuste",
              "texto": "Se integra el PR #3 de Isa (documentación por casos, Gestión paginada, pantallas del módulo); el menú y el encabezado vuelven a ser nwt-sidebar y nwt-toolbar del SDK con la lógica de perfiles y permisos",
              "donde": "Shell",
              "fecha": "2026-12-10",
              "commits": [
                "40fba5a"
              ]
            }
          ]
        },
        {
          "version": "0.3.0",
          "fecha": "2026-12-09",
          "cambios": [
            {
              "id": "CH-015",
              "tipo": "nuevo",
              "texto": "Nuevo acreditado: foto obligatoria que la plataforma valida sola (JPG o PNG, 5 MB, 300 px, de frente)",
              "donde": "Gestión de acreditables",
              "hu": [
                "HU-AC-07"
              ],
              "fecha": "2026-12-09",
              "commits": [
                "bd27c70"
              ]
            },
            {
              "id": "CH-016",
              "tipo": "nuevo",
              "texto": "Entregar, inactivar y reactivar con comentario opcional de 250 caracteres e icono de estado (verde con check, rojo con X)",
              "donde": "Lista de acreditados",
              "hu": [
                "HU-AC-08"
              ],
              "fecha": "2026-12-09",
              "commits": [
                "bd27c70",
                "b0f893d",
                "3298e87",
                "8fd4673"
              ]
            },
            {
              "id": "CH-017",
              "tipo": "nuevo",
              "texto": "El operador externo elimina registros para liberar el cupo, solo antes de mandarlos a acreditar; 20 cupos en el ejemplo y doble clic en «Registrar» para llenar el formulario",
              "donde": "Registros",
              "hu": [
                "HU-AC-09",
                "HU-AC-10"
              ],
              "fecha": "2026-12-09",
              "commits": [
                "bd27c70",
                "e09396d",
                "49aec90"
              ]
            },
            {
              "id": "CH-018",
              "tipo": "nuevo",
              "texto": "«También se acredita en el evento» en Usuarios; Mi perfil con foto para operador externo y validador; foto de gestor y operador desde su perfil en Usuarios; puntito de aviso en el panel",
              "donde": "Usuarios · Mi perfil",
              "hu": [
                "HU-AC-11",
                "HU-AC-12",
                "HU-AC-13",
                "HU-AC-14"
              ],
              "fecha": "2026-12-09",
              "commits": [
                "bd27c70",
                "33e18eb",
                "cd374cd"
              ]
            },
            {
              "id": "CH-019",
              "tipo": "ajuste",
              "texto": "Resumen: «Por subsanar» pasa a «Por revisar documentación» y va antes de «Generadas»; se quita «Personal de misión»; columnas por rol centradas",
              "donde": "Resumen",
              "hu": [
                "HU-AC-01",
                "HU-AC-03",
                "HU-AC-04"
              ],
              "fecha": "2026-12-09",
              "commits": [
                "696ead9",
                "1538b05",
                "1d19cb4"
              ]
            },
            {
              "id": "CH-020",
              "tipo": "ajuste",
              "texto": "Modales, menús, avisos, tablas y campos con los tokens del SDK foundations; Google Sans en toda la demo",
              "donde": "Estilos",
              "fecha": "2026-12-09",
              "commits": [
                "4aac123",
                "d3485fe",
                "9193ebc"
              ]
            },
            {
              "id": "CH-021",
              "tipo": "ajuste",
              "texto": "Los enlaces del panel abren la demo con el perfil (?rol=) y la pantalla (#/…) que piden",
              "ambito": "documentacion",
              "donde": "Documentación",
              "fecha": "2026-12-09"
            },
            {
              "id": "CH-022",
              "tipo": "nuevo",
              "texto": "Historias HU-AC-07 a HU-AC-14, fase 3 con flujos, datos y reglas, y casos guiados de los ajustes con Danna; el Resumen usa los nombres nuevos",
              "ambito": "documentacion",
              "donde": "Documentación › Fase 3",
              "hu": [
                "HU-AC-07",
                "HU-AC-08",
                "HU-AC-09",
                "HU-AC-10",
                "HU-AC-11",
                "HU-AC-12",
                "HU-AC-13",
                "HU-AC-14"
              ],
              "fecha": "2026-12-09"
            }
          ]
        },
        {
          "version": "0.2.0",
          "fecha": "2026-12-07",
          "cambios": [
            {
              "id": "CH-008",
              "tipo": "nuevo",
              "texto": "El menú navega a todas las pantallas del módulo, cada una con su ícono",
              "donde": "Menú lateral",
              "fecha": "2026-12-07",
              "commits": [
                "3d88212"
              ]
            },
            {
              "id": "CH-009",
              "tipo": "ajuste",
              "texto": "Resumen y menú afinados con el SDK: botón de descarga, títulos y parches documentados en MIGRACION-SDK.md",
              "donde": "Resumen",
              "fecha": "2026-12-07",
              "commits": [
                "3d88212"
              ]
            },
            {
              "id": "CH-010",
              "tipo": "nuevo",
              "texto": "Documentación: para qué existe, historias de PROD-97, superficie, flujo del avance, datos y base técnica",
              "ambito": "documentacion",
              "donde": "Documentación › Fase 1",
              "hu": [
                "HU-AC-01",
                "HU-AC-02",
                "HU-AC-03",
                "HU-AC-04",
                "HU-AC-05",
                "HU-AC-06"
              ],
              "fecha": "2026-12-07",
              "commits": [
                "9019b5e"
              ]
            },
            {
              "id": "CH-011",
              "tipo": "nuevo",
              "texto": "Documentación: superficie y flujo de las 9 pantallas del módulo, como contexto",
              "ambito": "documentacion",
              "donde": "Documentación › Fase 2",
              "fecha": "2026-12-07",
              "commits": [
                "9019b5e"
              ]
            },
            {
              "id": "CH-012",
              "tipo": "nuevo",
              "texto": "Casos guiados del Resumen y del módulo",
              "ambito": "documentacion",
              "donde": "Documentación › Historias y Casos",
              "fecha": "2026-12-07",
              "commits": [
                "9019b5e"
              ]
            },
            {
              "id": "CH-013",
              "tipo": "arreglo",
              "texto": "Las previas de cada pantalla del módulo muestran su pantalla y no el Resumen",
              "donde": "proyecto.json · pantallas",
              "fecha": "2026-12-07",
              "commits": [
                "9019b5e"
              ]
            },
            {
              "id": "CH-014",
              "tipo": "nuevo",
              "texto": "Demo → SDK App: cómo pasa el Resumen al micro de acreditaciones y qué se queda en la demo",
              "ambito": "documentacion",
              "donde": "Documentación · Demo → SDK App",
              "fecha": "2026-12-07",
              "commits": [
                "9019b5e"
              ]
            }
          ]
        },
        {
          "version": "0.1.0",
          "fecha": "2026-12-07",
          "cambios": [
            {
              "id": "CH-001",
              "tipo": "nuevo",
              "texto": "Resumen con los datos de hoy: generadas, por subsanar y entregadas por deporte, rol y delegación (opción A)",
              "hu": [
                "HU-AC-01"
              ],
              "fecha": "2026-12-07",
              "ver": "../../../mobile/apps/acreditaciones/index.html?vista=hoy",
              "commits": [
                "b01209d",
                "32ff613"
              ]
            },
            {
              "id": "CH-002",
              "tipo": "nuevo",
              "texto": "Resumen con todos los datos: del inscrito al carné entregado, con cupo y pendientes por responsable (opción B, cifras ilustrativas)",
              "hu": [
                "HU-AC-02",
                "HU-AC-03"
              ],
              "fecha": "2026-12-07",
              "ver": "../../../mobile/apps/acreditaciones/index.html?vista=todos",
              "commits": [
                "32ff613"
              ]
            },
            {
              "id": "CH-003",
              "tipo": "nuevo",
              "texto": "Filtros por fase, delegación y rol, detalle por deporte e informe en CSV",
              "hu": [
                "HU-AC-04",
                "HU-AC-05",
                "HU-AC-06"
              ],
              "fecha": "2026-12-07",
              "commits": [
                "b01209d",
                "32ff613"
              ]
            },
            {
              "id": "CH-004",
              "tipo": "nuevo",
              "texto": "Un solo evento, Juegos Intercolegiados 2026, con entrada directa al Resumen",
              "fecha": "2026-12-07",
              "commits": [
                "f8ef7ca",
                "fcaee2b"
              ]
            },
            {
              "id": "CH-005",
              "tipo": "nuevo",
              "texto": "Las 9 pantallas del módulo se abren desde el marco con su propio enlace",
              "fecha": "2026-12-07",
              "commits": [
                "989b1cb"
              ]
            },
            {
              "id": "CH-006",
              "tipo": "ajuste",
              "texto": "Menú y encabezado con los componentes del SDK (Stencil y foundations)",
              "donde": "Menú y encabezado",
              "fecha": "2026-12-07",
              "commits": [
                "a8ab926",
                "7ce9615"
              ]
            },
            {
              "id": "CH-007",
              "tipo": "arreglo",
              "texto": "El Resumen abre en la opción que pide el enlace (?vista=), aunque haya otra guardada",
              "fecha": "2026-12-07",
              "commits": [
                "5fa7219"
              ]
            }
          ]
        }
      ],
      "repo": "https://github.com/jguzman-naowee/design-demo-acreditaciones"
    }
  }
];
