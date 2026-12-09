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
    "fase": "Fase 1",
    "etiqueta": "Ministerio del Deporte",
    "roles": [],
    "apps": [
      {
        "id": "acreditaciones",
        "nombre": "Acreditaciones",
        "sdk": "stencil",
        "casos": "casos/acreditaciones.js",
        "web": {
          "inicio": "../../../mobile/apps/acreditaciones/index.html"
        },
        "pantallas": [
          {
            "id": "hoy",
            "titulo": "Resumen · datos de hoy",
            "query": {
              "vista": "hoy"
            }
          },
          {
            "id": "todos",
            "titulo": "Resumen · todos los datos",
            "query": {
              "vista": "todos"
            }
          },
          {
            "id": "permisos",
            "titulo": "Permisos de acceso",
            "query": {
              "ruta": "/parametrization/access-permissions"
            }
          },
          {
            "id": "tipos",
            "titulo": "Tipos de acreditados",
            "query": {
              "ruta": "/parametrization/accredited-types"
            }
          },
          {
            "id": "gestion",
            "titulo": "Gestión de acreditables",
            "query": {
              "ruta": "/delivery/enabled"
            }
          },
          {
            "id": "lista",
            "titulo": "Lista de acreditados",
            "query": {
              "ruta": "/delivery/accredited"
            }
          },
          {
            "id": "evento",
            "titulo": "Acreditados del evento",
            "query": {
              "ruta": "/delivery/event-accredited"
            }
          },
          {
            "id": "lotes",
            "titulo": "Lotes de acreditaciones",
            "query": {
              "ruta": "/delivery/card-batches"
            }
          },
          {
            "id": "historial",
            "titulo": "Historial de movimientos",
            "query": {
              "ruta": "/delivery/history"
            }
          },
          {
            "id": "validar",
            "titulo": "Validar acceso",
            "query": {
              "ruta": "/validation/validate"
            }
          },
          {
            "id": "accesos",
            "titulo": "Lista de accesos",
            "query": {
              "ruta": "/validation/access-control"
            }
          },
          {
            "id": "usuarios",
            "titulo": "Usuarios",
            "hash": "#/usuarios",
            "query": {
              "r": "/delivery/enabled",
              "rol": "gestor"
            }
          },
          {
            "id": "registros",
            "titulo": "Registros del operador externo",
            "hash": "#/registros",
            "query": {
              "r": "/delivery/enabled",
              "rol": "externo"
            }
          },
          {
            "id": "miperfil",
            "titulo": "Mi perfil del operador externo",
            "hash": "#/miperfil",
            "query": {
              "r": "/delivery/enabled",
              "rol": "externo"
            }
          },
          {
            "id": "perfilvalidador",
            "titulo": "Mi perfil del validador",
            "hash": "#/perfilvalidador",
            "query": {
              "r": "/delivery/enabled",
              "rol": "validador"
            }
          },
          {
            "id": "escanear",
            "titulo": "Escanear y validar (app del validador)",
            "hash": "#/validador",
            "query": {
              "r": "/delivery/enabled",
              "rol": "validador"
            }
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
          "nombre": "Fase 1",
          "actual": true,
          "titulo": "Resumen de avance (PROD-97)",
          "pestanas": [
            {
              "id": "para",
              "etiqueta": "Para qué existe",
              "seccion": "para",
              "fuente": "docs/trabajos.json"
            },
            {
              "id": "historias",
              "etiqueta": "Historias",
              "seccion": "historias",
              "grupos": [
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
                "resumen"
              ]
            },
            {
              "id": "flujos",
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-resumen.json"
            },
            {
              "id": "datos",
              "etiqueta": "Datos",
              "seccion": "datos",
              "fuente": "docs/datos.json"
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
          "id": "f3",
          "nombre": "Fase 3",
          "actual": false,
          "titulo": "Refinamiento del módulo con Danna (9-dic-2026)",
          "pestanas": [
            {
              "id": "historias",
              "etiqueta": "Historias",
              "seccion": "historias",
              "grupos": [
                "gestion",
                "externo",
                "perfil"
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
                "externo",
                "perfil"
              ]
            },
            {
              "id": "flujos",
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-refinamiento.json"
            },
            {
              "id": "datos",
              "etiqueta": "Datos y reglas",
              "seccion": "datos",
              "fuente": "docs/datos-refinamiento.json"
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
          "nombre": "Fase 2",
          "titulo": "Módulo compilado (contexto)",
          "pestanas": [
            {
              "id": "superficie",
              "etiqueta": "Superficie",
              "seccion": "superficie",
              "grupos": [
                "parametrizacion",
                "entrega",
                "validacion",
                "modulo"
              ]
            },
            {
              "id": "flujos",
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos-modulo.json"
            },
            {
              "id": "casos",
              "etiqueta": "Casos",
              "seccion": "casos",
              "grupos": [
                "modulo"
              ]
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
      "pendiente": [],
      "versiones": [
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
