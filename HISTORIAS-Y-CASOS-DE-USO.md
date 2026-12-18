# Acreditaciones · Historias y casos de uso

Todo lo que se ha definido para el módulo de acreditaciones, desde el primer relato (4-nov-2026) hasta hoy (11-dic-2026). Está dividido en dos partes que siguen el orden real del trabajo: **Parte 1, parametrización** (dejar el evento listo) y **Parte 2, entrega y validación** (acreditar, entregar el carné y controlar la puerta). Cada parte trae su recorrido, sus casos de uso y sus reglas.

**Cómo se lee.** Cada caso de uso (`CU`) dice quién lo hace, qué pasa y qué reglas lo gobiernan. `HU-AC-xx` apunta a la historia de usuario equivalente en la documentación del marco (`marco/proyectos/acreditaciones/docs/historias.json`), que trae los criterios de aceptación. Los casos sin `HU-AC` son origen o contexto que todavía no tienen historia propia.

**Fuentes.** Relato inicial de Isa (4-nov) · ticket PROD-97 (épica PROD-98, Acreditaciones JIN) y el artefacto de Jorge (Resumen, opciones A y B) · reunión con Danna del 24-nov, sus audios de WhatsApp del 25-nov y la foto de roles · Figma «Acreditaciones» · las revisiones con Danna y los ajustes de Isa a lo largo del refinamiento · la revisión del 9-dic.

---

---

## 1. De dónde sale el módulo

En los eventos deportivos se acreditan las personas que participan: deportistas, personal de apoyo, organización, prensa, voluntarios. Hasta los Juegos Intercolegiados 2025 las acreditaciones se hacían con un PDF (`Acreditaciones_Juegos_Intercolegiados_2025_Vs3.pdf`) que **no seguía los lineamientos de las acreditaciones olímpicas**. El primer pedido fue validar ese carné contra lo que exige el estándar y rediseñarlo. El evento es Juegos Nacionales 2027; la demo trabaja con Juegos Intercolegiados · Fase Regional.

**Qué exige una acreditación olímpica** (lo que se pegó el 4-nov y de ahí salen casi todas las pantallas de parametrización):


| Bloque                | Qué lleva                                                                                                                                                 | De qué pantalla sale                                    |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Identidad             | Foto oficial a color, fondo blanco, rostro del 70 % al 80 %; apellidos en mayúsculas; nombres; organización o país                                        | Registro con foto validada (CU-E1)                      |
| Operación y seguridad | Número de registro único; QR / código de barras; chip RFID (no visible)                                                                                   | Lotes (CU-E3) y Validación (CU-V1)                      |
| Privilegios           | Código de categoría; franja de color de la categoría; **zonas** numeradas (1 Villa, 2 competencia, 4 prensa, 5 transmisión, 6 VIP); códigos de transporte | Categorías (CU-P3), Permisos: zonas y servicios (CU-P2) |
| Reverso               | Texto legal y firmas                                                                                                                                      | Plantilla del carné                                     |


Es la razón de que los permisos se dividan en **zonas** (llevan número) y **servicios** (llevan ícono) y de que cada tipo de acreditado tenga una **categoría** con siglas y color: es la franja con siglas al pie del carné.

---

---

## 2. Quién usa el módulo

### Cuatro roles de plataforma (quién gestiona)


| Rol                            | Qué hace                                                                                                                             | Qué no hace                                                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| **Gestor de acreditaciones**   | Todo: usuarios, permisos, categorías, tipos, formularios; entrega; validaciones; auditoría. Crea operadores, externos y validadores. | —                                                                    |
| **Operador de acreditaciones** | Apoya al gestor: toda la Entrega (registro manual, generar, entregar, inactivar), formularios y operadores externos.                 | No crea roles ni tipos de acreditado. Solo crea operadores externos. |
| **Operador externo**           | Registra a las personas de su delegación o grupo, revisa sus documentos y las **manda a acreditar**.                                 | No acredita, no entrega, no valida accesos.                          |
| **Validador**                  | Escanea el QR y registra el uso de un servicio, solo de los permisos que tiene asignados.                                            | No ve nada más.                                                      |


La foto de roles del 25-nov los fijó así. «Coordinador de acreditados» se reemplazó por «Operador externo» porque Danna dijo que sonaba por encima del operador y es otra cosa; ya **no hay herencia** entre ellos.

### Rol de plataforma ≠ tipo de acreditado

- **Rol de plataforma** = quién gestiona.
- **Tipo de acreditado** = quién se acredita (voluntarios, prensa, coordinador de voluntarios…).

Un coordinador de voluntarios sigue siendo un tipo de acreditado; si además registra, tiene el rol de plataforma «operador externo» y su acreditación dice siempre el tipo que se le asignó (por ejemplo «Coordinador de voluntarios»).

### Tres «padres» de tipos de acreditado

1. **Personal de la delegación**: deportistas, docente entrenador, docente asistente, auxiliar de discapacidad… Se inscriben en otros módulos (Inscripción → Promoción → Documentación (anclados a un deporte). Acreditaciones los trae como tipos **«Por configurar»**: no se crean, solo se editan para darles categoría y permisos y, después, se inactivan.
2. **Personal del evento**: externos del día del evento o registrados por operadores externos: médicos, voluntarios, coordinador de voluntarios, prensa… Se crean aquí.
3. **Personal Naowee**: coordinador Naowee, digitador Naowee… Se crean aquí.

### Eventos, jerarquía y entrada

- La **gestión de usuarios es de cada evento** y vive dentro de él, no en un nivel global.
- Los roles van escalados: el de arriba puede hacer lo de los de abajo, y si el inferior no actúa, el superior lo hace.
- Solo salen los eventos con acreditación configurada.
- El operador de acreditaciones entra directo a su evento salvo que tenga dos o más. El operador externo y el validador entran directo al evento que se les asignó.

---

---

## Parte 1 · Parametrización

**Qué resuelve.** Dejar el evento listo para acreditar: que cada carné diga a dónde entra la persona y qué servicios usa, y que cada quien tenga el acceso que le toca. Termina cuando hay usuarios con su rol y formulario, y los tipos de acreditado tienen categoría, permisos y validación.

**Quién.** Gestor de acreditaciones (todo). El operador de acreditaciones apoya con formularios y crea operadores externos.

**Recorrido** (orden que aclaró Danna; los catálogos se crean antes de que el tipo los use):

1. Entra al evento y ve su menú (CU-A1).
2. Crea los **permisos** de acceso: zonas y servicios (CU-P2).
3. Define las **categorías** con sus siglas y color (CU-P3).
4. Configura los **tipos de acreditado** y su validación; completa los de la delegación (CU-P4, CU-P9).
5. Arma los **formularios** de registro (CU-P5).
6. Crea los **usuarios** del evento y revisa su perfil (CU-P1, CU-P6).
7. Marca quién **también se acredita** y carga la foto de gestor y operador (CU-P7, CU-P8).


### Entrada y navegación

**CU-A1 · Entrar y ver solo lo que mi rol permite** · `HU-AC-15`
Cada rol ve su menú: el gestor, Parametrización, Entrega, Validaciones y Auditoría; el operador, la Entrega y los operadores externos; el externo, Registros y Mi perfil; el validador, Escanear y validar. Cambiar de perfil actualiza la pantalla (no se queda la del rol anterior).

### Parametrización (la hace el gestor)

El orden de configuración que aclaró Danna: **1)** crear el tipo de acreditado, **2)** darle sus permisos, **3)** definir el registro (manual, o externo por formulario y operador externo).

**CU-P1 · Crear usuarios del evento** · `HU-AC-20`
Tres pasos. **Correo primero**: si la plataforma ya conoce a la persona, rellena sus datos y le manda la invitación; si no, se escribe y se siguen llenando datos. **Datos** en cuatro campos de nombre (solo primer nombre y primer apellido obligatorios), tipo y número de documento, vigencia opcional. **Rol y permisos**. El operador externo lleva su tipo de acreditado y los tipos que puede registrar; **cada tipo trae su propio cupo** (opcional) **y su propio formulario** (obligatorio; si no hay ninguno creado, no se puede seguir). Así, un mismo operador puede registrar 20 voluntarios con datos básicos y foto, y 10 médicos que además llevan una certificación laboral. Los permisos por defecto del externo son registrar, revisar (aprobar o rechazar documentos), mandar a acreditar y crear un enlace para registros masivos. Solo se crean operador, externo y validador desde aquí; el gestor se lista pero no se crea. Al crear, el usuario recibe sus credenciales por correo.

**CU-P2 · Permisos de acceso: zonas y servicios** · `HU-AC-16`
Dos pestañas. **Zona**: nombre, descripción opcional, indicativo o número **único**, sedes (obligatorio), etiquetas; sin ícono. **Servicio**: igual pero con **ícono obligatorio** en lugar del indicativo. Las etiquetas (desayuno, almuerzo, cena, merienda) se escriben y se agregan al vuelo. Cuántas veces se usa un permiso **no se define aquí**: se define por tipo de acreditado.

**CU-P3 · Categorías de acreditación** · `HU-AC-17`
Nombre + siglas + color, que forman la franja al pie del carné (COJNJ, MINDEP…). Las siglas se sugieren con la inicial de cada palabra y quedan como el usuario las edite; deben ser únicas. El color se pone por nombre, por barra cromática o por código hex.

**CU-P4 · Tipos de acreditados y su validación** · `HU-AC-18`
Cada tipo tiene padre, categoría (obligatoria), al menos un permiso y su validación. Un permiso con etiquetas las trae todas elegidas y se quitan las que no aplican. **La validación se fija por tipo, no por permiso** («Cuenta con validación» + tope por etiqueta, en total o por día): los periodistas reciben una merienda, los deportistas todas las comidas. Si hay un tope general, la suma de los topes por etiqueta debe coincidir.

**CU-P5 · Armar formularios de registro** · `HU-AC-19`
No es un Google Forms: un editor sencillo con vista previa en vivo. Preguntas abiertas (texto, párrafo, número, fecha), selectores (una o varias opciones, o la lista predeterminada **«Departamento y municipio»**, que se elige dentro del selector en «Lista de opciones»: trae todos los departamentos y los 1.122 municipios de Colombia, se elige primero el departamento y luego su municipio o ciudad, y no hay opciones que armar) y archivos (PDF, JPG, PNG, con tope de MB), con subtítulo, obligatoria u opcional, reordenables. Hay **documentos preestablecidos** (foto tipo documento, documento de identidad, certificado médico, carta o aval) para que el back sepa qué documento llega, con **«Validar con IA»** opcional por documento. El formulario del operador externo pide: primer y segundo nombre, primer y segundo apellido, tipo y número de documento, foto fondo blanco, fecha de nacimiento, ciudad y departamento. Cada formulario está en **Borrador, Publicado o Inactivo**: al crearlo se guarda como **borrador** y sigue así hasta que se asigna a un operador externo activo; ahí se **publica solo** (no hay botón «Publicar») y recibe su enlace. Se **inactiva** a mano («Inactivar» en el menú) o **solo al vencer su vigencia**; un formulario vencido se reactiva editando la vigencia. Cada formulario define la **vigencia de su enlace** en el **modal de confirmación al guardar** (no en el editor): bloque «Vigencia del enlace» con el selector «¿El enlace expira?» (No / Sí, con fechas) y, si expira, fecha de activación y fecha de cierre, obligatorias; sin ellas no deja guardar. En el catálogo, la columna «Vigencia» muestra las fechas de activación y cierre (o «Sin vencimiento»), y una columna sin título (entre «Estado» y el menú) muestra «⚠ Sin asignar» en los formularios activos que aún no tienen operador; en los demás queda vacía, sin nombres de operador.

**CU-P6 · Ver y gestionar el perfil de un usuario** · `HU-AC-21`
Un perfil por persona con datos, acceso y permisos, un solo «Editar», historial paginado (qué hizo, cuándo, quién) y, si es operador externo, sus registros, el detalle de documentos y sus **enlaces de registro**, uno por formulario, que el gestor copia. Al editar, el gestor puede agregar otro tipo con su formulario y quitar uno sin registros (el tipo y el formulario de los que ya existen no se editan). Desde ahí se inactiva o activa. Es donde el gestor ve lo que hacen los usuarios menores.

**CU-P7 · Parametrizar que un usuario también se acredita** · `HU-AC-11`
Un gestor, operador o validador que también se acredita lleva el interruptor «También se acredita en el evento» y es obligatorio elegir su tipo de acreditado.

**CU-P8 · Foto de gestor y operador desde Usuarios** · `HU-AC-13`
Quienes no tienen «Mi perfil» cargan su foto desde su perfil en Usuarios. Mientras falta, la sección lleva un «1» y el ítem Usuarios un puntito rojo. Un gestor ve el estado de la foto de otro pero no la carga.

**CU-P9 · Completar y retirar los tipos de acreditado de la delegación** · *sin historia aún*
Los tipos del personal de la delegación (deportista, docente entrenador, docente asistente, auxiliar de discapacidad…) llegan «Por configurar» desde Inscripción → Promoción → Documentación. El gestor no los crea: **los edita** para darles categoría, permisos y validación (CU-P4) y, terminado el evento o cuando ya no aplican, **los inactiva**. Mientras estén «Por configurar», las personas de ese tipo no pueden generarse en la Parte 2.

### Reglas de la Parte 1

1. Orden de configuración: primero los permisos y las categorías, luego el tipo de acreditado que los usa, y al final el registro (manual, o externo por formulario y operador externo). *Danna lo planteó como «tipo → permisos → registro»; en pantalla el tipo exige al menos un permiso y una categoría ya creados.*
2. Los tipos de la delegación vienen de otros módulos, entran «Por configurar» y no se crean aquí.
3. Zona = número único, sin ícono. Servicio = ícono obligatorio, sin número.
4. La categoría del tipo es obligatoria y da la franja con siglas del carné.
5. **La validación (tope por número, fecha o ambos, por etiqueta) se parametriza por tipo, no por permiso.** Si hay tope general, los topes por etiqueta suman.
6. Los roles van escalados; el superior puede hacer lo del inferior y ve la trazabilidad.
7. Un formulario nuevo se guarda como borrador hasta que se asigna a un operador externo activo; entonces se publica solo, y vuelve a borrador si pierde a su operador. Se inactiva a mano o al vencer su vigencia. Un operador no usa el mismo formulario para dos tipos: el enlace del formulario es el que dice el tipo.

---

## Parte 2 · Entrega y validación

**Qué resuelve.** Que las personas se registren por el canal que les toca, que su foto y documentos estén validados, que el carné se genere, se entregue con trazabilidad y se valide en la puerta. Cierra con el control de accesos y la auditoría.

**Quién.** Operador externo y persona invitada (registro), gestor u operador (generar y entregar), validador (puerta), gestor (control y auditoría).

**Recorrido:**

1. La persona **llega** por una de cuatro vías: delegación (otros módulos), operador externo, enlace público o registro manual el día del evento (CU-X1, CU-X6, CU-E1, CU-E6).
2. El operador externo **revisa documentos** y manda a acreditar; la plataforma valida la foto (CU-X2, CU-E1).
3. En **Gestión de acreditables** se agrupa y se genera el **lote** (CU-E2).
4. Se consultan los **lotes** y la lista de acreditados; se **entrega, inactiva o reactiva** con comentario (CU-E3 a CU-E5).
5. Se **programan los certificados** de participación (CU-E7).
6. En la puerta, el validador **escanea el carné** y valida un servicio; todo intento queda guardado (CU-V1, CU-V3).
7. El gestor **controla los accesos** y **audita** el evento (CU-V2, CU-U1).


### Registro: operador externo y persona invitada

**CU-X1 · Registrar acreditados** · `HU-AC-09`
Cuando recién entra no hay nada; ve su estado de cupos. Registra a mano con el formulario que el gestor le asignó **para cada tipo** (si tiene varios, el formulario abre con un desplegable «Tipo de persona» que muestra los cupos libres de cada uno; al elegir uno aparece su formulario y puede cambiar de tipo en cualquier momento), o comparte **un enlace por formulario**, que abre ese formulario sin iniciar sesión. Cada registro nace «Por revisar». La tabla se separa por estado: Por revisar, Listos, Rechazados, Enviados. Solo ve lo que él registró.

**CU-X2 · Compartir el enlace y revisar documentos** · `HU-AC-29`
Cada formulario publicado tiene su propio enlace. El operador externo no genera ni regenera enlaces (solo los copia): los crea el sistema al asignarle el formulario y los mantiene el gestor; al editar y guardar un formulario, su enlace muestra la versión nueva con el mismo código. El enlace sigue al formulario aunque cambie de operador: si el operador se inactiva, el formulario vuelve a borrador y el enlace se ve caído; al asignarlo a otro operador, este hereda el mismo enlace (los registros ya recibidos se quedan con el operador anterior y los nuevos van al nuevo); «Enlaces de registro» los lista: una fila por formulario con su tipo, su estado («Recibiendo registros», «Cupo completo», «En borrador», «Inactivo») el enlace con «Copiar» dentro del campo y la vigencia del formulario («Vigencia: del … al …» o «sin vencimiento»); el gestor ve los mismos en el perfil del operador (Usuarios). Un formulario en borrador, inactivo o con el cupo lleno no da enlace y el campo sale gris con el motivo. La vigencia la define cada formulario: «¿El enlace expira?» (No / Sí, con fechas) y, si expira, fecha de activación y fecha de cierre (incluido). Antes de la activación el enlace se puede copiar pero la página dice «Este formulario aún no abre»; después del cierre queda gris y dice «Este formulario ya cerró». La fila del enlace dice «Recibiendo hasta el …», «Abre el …» o «Cerrado el …». El detalle muestra los documentos con estado, vista previa con zoom, aprobar o rechazar (la nota es obligatoria al rechazar) e historial. Con todo aprobado, el botón es «Enviar a acreditar» y la persona pasa a Gestión de acreditables. Si no están correctos no puede mandar a acreditar.

**CU-X3 · Eliminar un registro y liberar el cupo** · `HU-AC-10`
Alguien de las 20 personas decide no participar: se elimina para liberar el cupo, **solo antes de mandarlo a acreditar**. Después, hay que hablar con el coordinador. Pide confirmación y llega un aviso.

**CU-X4 · Respetar el tope de cupos** · `HU-AC-31`
El tope es **por tipo**. Al llenar uno, ese tipo ya no se puede registrar (sale deshabilitado en el registro a mano y **se cierra el enlace de su formulario**); cuando se llenan **todos**, se bloquea «Registrar acreditado». Eliminar libera el cupo de su tipo; ampliar lo hace el gestor desde Usuarios. El operador ve sus cupos por tipo («Voluntario 12 de 20 · Personal médico 3 de 10»).

**CU-X5 · Notificaciones y Mi perfil del operador externo** · `HU-AC-32`
La campana avisa que ya puede registrar, que alguien cargó un documento, que completó sus cupos… «Mi perfil» tiene el mismo formato que los demás; su puntito rojo avisa que le falta la foto.

**CU-X6 · Registrarme desde el enlace** · `HU-AC-30` (persona invitada, sin inicio de sesión)
El enlace es de **un formulario**: entra directo a él, sin elegir tipo (si el formulario tiene vigencia ve «Disponible hasta dd/mm/aaaa»; antes de la activación, que aún no abre; después del cierre, que ya cerró), y queda registrada con el tipo de ese formulario. Si el formulario ya no está publicado, el operador ya no lo tiene o su tipo llenó el cupo, ve que el formulario no está disponible. País fijo Colombia; «Enviar documentos» se habilita con todo lo obligatorio y la política de datos aceptada. El registro le llega al operador como «Por revisar», vía «Enlace».

### Caso: operador externo con varios tipos de acreditado (formulario distinto por tipo)

Un mismo operador externo puede registrar tipos con requisitos distintos y con topes distintos, con **un enlace por formulario** (pedido de Danna: si la persona elige su tipo, puede inscribirse en el que no es).

1. **El gestor arma los formularios** (`HU-AC-19`, «Formularios de registro»): «Registro de voluntarios» (datos básicos y solo la foto del documento) y «Registro de médicos» (además especialidad, registro médico y certificación laboral en PDF). Al crearlo queda en **borrador**; se **publica** cuando ya está asignado a un operador externo que reciba sus registros. Sin operador, una alerta lo avisa y sigue en borrador; si pierde a su operador, vuelve a borrador.
2. **El gestor crea al operador externo** (`HU-AC-20`, Usuarios → Nuevo usuario, paso 3): en la card «Tipos que puede registrar» cada fila es una regla: **Tipo + Cupo (opcional) + Formulario (obligatorio)**. «+ Agregar tipo» suma filas; siempre debe quedar al menos una, y ni un tipo ni un formulario se repiten (el enlace del formulario dice el tipo). Ejemplo: Voluntario · 20 · Registro de voluntarios, y Personal médico · 10 · Registro de médicos. No hay tope total, solo por tipo. Los permisos del rol no se muestran: vienen con él.
3. **Editar un perfil ya creado** (`HU-AC-21`, solo el gestor): el tipo y el formulario de una fila que ya existe no cambian, porque los registros hechos dependen de ellos; solo se ajusta el cupo. Sí se puede **agregar otro tipo con su formulario** («+ Agregar tipo», sin repetir tipo ni formulario) y **quitar un tipo solo si aún no tiene registros** (con registros, la ✕ sale deshabilitada y explica por qué; siempre queda al menos uno). Al guardar, el tipo nuevo recibe su enlace de registro en la card «Enlaces de registro» del perfil si su formulario está publicado. Para cambiar el formulario de un tipo con registros hay que inactivar al operador y crear otro.
4. **El operador registra a mano** (`HU-AC-09`): «Registrar acreditado» abre el formulario con el desplegable «Tipo de persona»; al elegir uno aparece su formulario y puede cambiar de tipo (los campos se limpian).
5. **El operador comparte el enlace de cada formulario** (`HU-AC-29`): uno para «Registro de voluntarios» y otro para «Registro de médicos». El gestor también los copia desde el perfil del operador, por ejemplo para publicarlos en una página web. **La persona invitada** (`HU-AC-30`) abre el enlace y entra directo a ese formulario: Voluntario, solo la foto; Personal médico, la foto y la certificación laboral. Cada documento pasa por «Cargando…», queda «Cargado» y se puede quitar. «Enviar formulario» se habilita con todo lo obligatorio cargado y la política de datos aceptada.
6. **El operador revisa y envía** (`HU-AC-29`, `HU-AC-31`): en Registros ve la card «Cupos de registro» (una barra por tipo, con la vigencia del formulario de ese tipo debajo), la columna «Tipo» en la tabla, el tipo en el detalle de «Revisar» y en los avisos al enviar («como Personal médico»), para saber a quién envía. Al llenar el cupo de un tipo, ese tipo sale deshabilitado y el enlace de su formulario se cierra; con todos llenos se bloquea el registro.

### Entrega de acreditaciones

**Gestión de acreditables.** Aquí aterriza lo que ya está listo para generar:

- **Personal de la delegación**: Inscripción → Promoción → Documentación (foto, etc.). Si los documentos se aprueban, aparece para acreditar y solo hay que generar. Si no tiene documentación, **no sale aquí** (por eso se quitaron las pestañas de estado).
- **Personal del evento** llega por operador externo o por formulario cargado en la página, ya con todo listo; el operador aprueba y manda a acreditar.
- Quien llega el día del evento (prensa, logística) se registra a mano (CU-E1).

**CU-E1 · Registrar a mano a una persona del evento, con foto validada** · `HU-AC-07`
«Nuevo acreditado», solo para personal del evento. Foto obligatoria que la plataforma valida sola: JPG o PNG, máximo 5 MB, 300 px y de frente. Cuatro estados (Por cargar, Validando, Foto válida, Rechazada); si se rechaza, dice el motivo. Al crear, la persona queda en Gestión de acreditables con su miniatura.

**CU-E2 · Generar lotes desde Gestión de acreditables** · `HU-AC-22`
Las acreditaciones llegan en tiempos distintos (hoy 3 de baloncesto prejuvenil masculino de Magdalena, el lunes el resto), así que se agrupan **por delegación, deporte, categoría y rama** (o por tipo y categoría) y se genera lo que ya está listo. Reglas:

- Se busca por nombre, documento o correo (se puede escribir la cédula) y los filtros son fijos y específicos.
- **Grupo de más de 15 personas → paginado interno de 15**, solo en ese grupo, para evitar el scroll infinito. No hay tamaño de lote manual.
- La casilla del título marca solo la **página visible**; lo marcado se conserva al cambiar de página.
- **«Generar lote (n)» sale bloqueado y con 0** hasta marcar a alguien.
- Si se genera uno manual, la plataforma abre el grupo y resalta dónde está.
- Al confirmar, el PDF se descarga solo, el lote queda como «parte N» y las personas **salen de aquí** y pasan a la lista de acreditados.
- La previsualización del carné se calcula según el **número del lote**, porque cambia cuántos caben en la hoja del PDF (la plataforma genera una plantilla impresa masiva, no el carné individual).

**CU-E3 · Consultar los lotes y su trazabilidad** · `HU-AC-23`
Lotes por grupo y parte, con quién lo generó, cuándo, cuántas acreditaciones y estado (Descargado o Entregado). Pestaña de trazabilidad: quién generó, descargó y entregó. Si todas las activas de un lote quedan entregadas, el lote pasa a Entregado.

**CU-E4 · Lista de acreditados y acciones en bloque** · `HU-AC-24`
Estado por fila (Activa, Entregada, Inactiva), icono de perfil público (el mismo que se ve al escanear el QR), número de lote como enlace. Entregar o inactivar de forma masiva con la casilla del título. **Entregada es un estado que no reemplaza «activa»**: una entregada sigue activa; inactiva es otra cosa. Se puede descargar el carné individual.

**CU-E5 · Comentario al entregar, inactivar o reactivar** · `HU-AC-08`
Campo opcional de hasta 250 caracteres con contador. Icono según estado: verde con check para entregar y reactivar, rojo con X para inactivar. Queda en la observación de la persona y en la traza del lote. Las inactivas no se entregan sin reactivar.

**CU-E6 · Cargar mi foto desde Mi perfil y pasar a acreditar solo** · `HU-AC-12`
Operador externo o validador que también se acredita: carga su foto, la plataforma la valida y, si cumple, pasa **automáticamente** a Gestión de acreditables. Hasta entonces el ítem «Mi perfil» lleva un puntito rojo. Si ya fue registrado como acreditado y ya tiene foto, el perfil la muestra cargada (se reconoce por documento o correo). Una vez enviada, no se cambia.

**CU-E7 · Programar y generar certificados de participación** · `HU-AC-25`
Una sola vista con fechas, lotes de generación manual y certificados vigentes (dos pestañas porque al final serán muchísimos). Con **fecha general**, todas las personas del evento descargan su certificado ese día. Un deporte puede tener **su propia fecha** (excepción, antes o después). Quien lo necesita antes (por ejemplo natación) lo **genera a mano**, por deporte o individual, lo descarga y lo envía. El gestor define fechas y genera; el operador puede o no, según los permisos de su rol. El botón del perfil público solo aparece cuando llega la fecha. Los certificados no traen foto, así que se quitó el estado de fallo: todos salen «Completado».

### Validación en la puerta

**CU-V1 · Escanear un carné y validar un servicio** · `HU-AC-27`
Ejemplo guía: un voluntario asignado a validar desayunos de deportistas en el comedor del hotel abre la app, escanea el QR y el app muestra a la persona. **Solo le sale el permiso que él tiene asignado** y que la persona también tiene. Muestra foto, nombre, tipo de acreditado y vigencia; cada servicio con sus etiquetas y su tope; si ya se alcanzó, no hay botón y queda el motivo. Queda trazabilidad, también de los intentos fallidos («Validación no exitosa» con motivo). La demo abre un celular con cámara «escaneando» y pasa a la app. Gestor, operador y validador pueden escanear y ver sus propias validaciones.

**CU-V2 · Control de accesos y reporte** · `HU-AC-28`
Gestor y operador ven todo lo que se validó: filtros de buscador, permiso, etiqueta y fecha; cada lectura con persona, servicio, tope y quién validó. Descarga de reporte en CSV.

**CU-V3 · Mi perfil de validador** · `HU-AC-14`
Se ve igual que el de los demás; la app con carnés de ejemplo se movió a «Escanear y validar». «Mi foto» solo si el validador también se acredita.

### Auditoría

**CU-U1 · Consultar la auditoría del evento** · `HU-AC-26`
Solo del gestor. Reúne los datos de las demás vistas: acreditados, validados y todo movimiento, con quién y cuándo. Tarjetas tipo dashboard con generadas, entregadas, inactivas y validaciones exitosas (con filtros, pasan a ser las de lo que se ve). Se busca por nombre o documento y filtra por fuente, autor, resultado, delegación, deporte, categoría, sexo y fecha. Ejemplo guía: «el estado de validación de un deportista de fútbol prejuvenil masculino de Atlántico». Descarga de reporte general o filtrado.

### Transversales

- **Mensajes y alertas** con los componentes del SDK (`naowee-message`: informativo, positivo, caution, negative); confirmaciones en la **esquina inferior derecha**; errores de campo recién al pulsar Siguiente.
- **Eventos con marca propia**: Intercolegiados (logo, portada, colores) y el perfil público con el banner del evento y, al escanear en celular, versión móvil.
- **Atajo solo de demo**: doble clic sobre «Registrar» llena el formulario con una persona de ejemplo; doble clic sobre «Siguiente», al crear un usuario, rellena ese paso con datos de prueba.

---

### Reglas de la Parte 2

1. Solo pasa a «habilitado» quien no tiene documentos rechazados; los documentos de deportistas se aprueban en otro módulo.
2. El operador externo no acredita ni entrega: solo manda a acreditar, y solo con documentos aprobados.
3. Un registro de operador externo se borra únicamente antes de mandarlo a acreditar.
4. El enlace de registro público es **por formulario**, su vigencia la define el formulario (no expira, o expira entre una fecha de activación y una de cierre) y se cierra cuando el tipo de ese formulario llena su cupo. Solo un formulario publicado (con operador externo asignado) da enlace.
5. La foto se valida con las mismas reglas en todas partes: JPG/PNG, 5 MB, 300 px, de frente.
6. Una persona que ya estaba registrada y tiene foto, la ve cargada; se reconoce por documento o correo.
7. Entregada ≠ inactiva: entregada sigue activa. Una inactiva debe reactivarse antes de entregarse.
8. El comentario al entregar, inactivar o reactivar es opcional y de hasta 250 caracteres.
9. Un grupo de más de 15 personas se pagina por dentro; «marcar todos» cuenta solo la página visible; el botón de lote cuenta 0 y se bloquea hasta marcar.
10. Un validador solo ve los servicios que tiene asignados y que el carné también tiene.
11. Todo intento de validación (exitoso o no) queda guardado.
12. Los certificados se habilitan por fecha general, con excepciones por deporte y generación manual.

---

## Anexo · Fase 1: Resumen de avance (PROD-97)

No es de ninguna de las dos partes: es la vista de seguimiento que pidió el ticket y que consume lo que producen ambas.

El ticket pedía mostrar el avance de las acreditaciones; **Jorge hizo dos vistas** y la demo trae las dos.

**CU-R1 · Ver el avance con los datos de hoy (opción A)** · `HU-AC-01`
Generadas, entregadas y por revisar documentación por deporte, rol y delegación. Se construye ya con lo que existe.

**CU-R2 · Ver el recorrido del inscrito al carné entregado (opción B)** · `HU-AC-02`
Cupo → Inscritos → Por revisar documentación → Listos sin acreditar → Generadas → Impresas → Entregadas. Necesita un servicio que reúna competencia, inscripción y documentos, que todavía no existe. Las cifras son ilustrativas.

**CU-R3 · Saber quién destraba cada pendiente** · `HU-AC-03`
«Por revisar documentación» le toca a la delegación; «Listos sin acreditar» le toca a Naowee.

**CU-R4 · Filtrar por fase, delegación y rol** · `HU-AC-04`
Dos filtros de rol: **«Rol con deporte»** (deportistas, personal de apoyo y cualquier rol que en la inscripción vincule un deporte) y **«Rol sin deporte»** (personal Naowee, logístico, voluntarios, médico; personal de misión se quitó). El personal de apoyo se elige en dos pasos dentro del mismo selector, sin un segundo desplegable. Cambia la unidad (deporte → prueba) según la fase.

**CU-R5 · Ver el detalle de un deporte** · `HU-AC-05`
Tabla que se despliega por deporte, con detalle por rol. Los roles sin deporte llevan una tarjeta general con el cupo.

**CU-R6 · Descargar el informe** · `HU-AC-06`
CSV con «;» que abre bien en Excel; el botón naranja va arriba a la derecha, frente al nombre del evento y su etiqueta «Activo».
