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
        "web": {
          "inicio": "../../../mobile/apps/acreditaciones/index.html"
        },
        "pantallas": [
          {
            "id": "hoy",
            "titulo": "Resumen · datos de hoy",
            "query": "vista=hoy"
          },
          {
            "id": "todos",
            "titulo": "Resumen · todos los datos",
            "query": "vista=todos"
          },
          {
            "id": "permisos",
            "titulo": "Permisos de acceso",
            "query": "ruta=/parametrization/access-permissions"
          },
          {
            "id": "tipos",
            "titulo": "Tipos de acreditados",
            "query": "ruta=/parametrization/accredited-types"
          },
          {
            "id": "gestion",
            "titulo": "Gestión de acreditables",
            "query": "ruta=/delivery/enabled"
          },
          {
            "id": "lista",
            "titulo": "Lista de acreditados",
            "query": "ruta=/delivery/accredited"
          },
          {
            "id": "evento",
            "titulo": "Acreditados del evento",
            "query": "ruta=/delivery/event-accredited"
          },
          {
            "id": "lotes",
            "titulo": "Lotes de acreditaciones",
            "query": "ruta=/delivery/card-batches"
          },
          {
            "id": "historial",
            "titulo": "Historial de movimientos",
            "query": "ruta=/delivery/history"
          },
          {
            "id": "validar",
            "titulo": "Validar acceso",
            "query": "ruta=/validation/validate"
          },
          {
            "id": "accesos",
            "titulo": "Lista de accesos",
            "query": "ruta=/validation/access-control"
          }
        ]
      }
    ],
    "docs": {
      "fases": []
    }
  }
];
