// Perfil «Operador externo» (tipo de acreditado: Coordinador de acreditaciones): pantalla «Registros» (#registros).
// Registra a su gente con el formulario que el gestor le asignó (a mano o por un enlace público sin login), revisa la documentación
// (aprueba o rechaza con motivo, como en la revisión documental de Incentivos) y manda a acreditar: la persona pasa a «Gestión de
// acreditables». Datos en localStorage `naowee.acreditaciones.externo.v1`; el enlace público es registro.html.
(() => {
  const H = window.ACRED_EU; if (!H) return;
  const { esc, sinTildes, ico, btn, th, td, tabla, buscador, alerta, modalBase, CHK, ahora, quien } = H;
  const KEY = 'naowee.acreditaciones.externo.v1';
  // El enlace ya no vence por sí solo (10 años): la vigencia la define cada formulario (¿expira?, activación y cierre).
  const HORAS = 87600;
  const ESTADOS = { POR_REVISAR: ['Por revisar', 'caution'], LISTO: ['Listo para acreditar', 'positive'], RECHAZADO: ['Rechazado', 'negative'], ENVIADO: ['Enviado a acreditar', 'informative'] };
  const DOCS = { PENDIENTE: ['En revisión', 'informative'], APROBADO: ['Aprobado', 'positive'], RECHAZADO: ['Rechazado', 'negative'] };
  const KPIS = [['POR_REVISAR', 'Por revisar'], ['RECHAZADO', 'Rechazados'], ['ENVIADO', 'Enviados a acreditar']];
  const TABS = [['POR_REVISAR', 'Por revisar'], ['APROBADOS', 'Aprobados'], ['RECHAZADO', 'Rechazados']];
  const tabDe = (e) => (e === 'LISTO' || e === 'ENVIADO' ? 'APROBADOS' : e);

  // ── Datos ──────────────────────────────────────────────────────────────────
  const lee = () => { try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d) return d; } catch (x) {} return { seq: 0, enlaces: [], registros: [] }; };
  const guarda = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (x) {} };
  // De quién son los registros: el operador externo ve los suyos; el gestor y el operador de acreditaciones pueden abrir los de otra persona.
  const dueno = () => ((window.__ACRED_ROL__ && window.__ACRED_ROL__()) !== 'externo' && window.__EXT_OWNER__) || quien();
  const usuario = (n = dueno()) => { try { const d = JSON.parse(localStorage.getItem('naowee.acreditaciones.usuarios.v4') || 'null'); return d && (d.usuarios || []).find((x) => x.nombre === n); } catch (x) { return null; } };
  const formDe = (id) => { const l = window.ACRED_FORMS ? window.ACRED_FORMS.lista() : []; return l.find((f) => f.id === id) || null; };
  const nomTipo = (c) => { const r = (((window.__ACRED_ESTADO__ || {}).roles) || []).find((x) => x.code === c); return r ? String(r.role_name || c).replace(/\s*\([^)]*\)\s*$/, '') : (c || 'Registro'); };
  // Cada tipo que el operador puede registrar lleva SU cupo (0 = sin límite) y SU formulario. Lo guardado antes con un solo cupo y un solo
  // formulario se lee como el mismo valor para todos los tipos.
  // Isa Pabon (demo) registra Voluntario (cupo 20, solo foto) y Personal médico (cupo 10, foto y certificación laboral).
  // Aquí se crean esos dos tipos en el evento si no existen.
  const TIPOS_DEMO = [['9d2f0a2b-0000-4000-8000-0000000000b1', 'Voluntario', 'VOLUNTARIO', 'MINDEP'], ['9d2f0a2b-0000-4000-8000-0000000000b2', 'Personal médico', 'PERSONAL_MEDICO', 'COJNJ']];
  const tiposDemo = () => {
    const est = window.__ACRED_ESTADO__; if (!est || !est.roles) return; let n = false;
    // «Voluntarios» y «Médicos» (a1, a2) duplicaban al Voluntario de las 100 personas: se quitan de lo ya guardado.
    for (let i = est.roles.length - 1; i >= 0; i--) if (/-0000000000a[12]$/.test(est.roles[i].code)) { est.roles.splice(i, 1); n = true; }
    const aps = est.accessPermissions || [], ya = est.roles.flatMap((r) => r.permissions || []);
    const permisos = [23, 24].map((id, k) => { const p = aps.find((x) => x.id === id), m = ya.find((x) => x.permission_id === id); return p && Object.assign({ permission_id: id, permission_name: p.name, has_limit: !!p.has_limit }, m, { order: k + 1 }); }).filter(Boolean);
    TIPOS_DEMO.forEach(([code, nombre, rc, cat], i) => {
      if (est.roles.some((r) => r.code === code)) return;
      est.roles.push({ code, id: 90 + i, role_name: nombre, role_code: rc, platform_role: 'MISSION_STAFF', platform_subrole: 'PER', event_id: 7, is_active: true, permissions: permisos.map((p) => Object.assign({}, p)), acred_categoria: cat }); n = true;
    });
    if (n) { try { window.__ACRED_PERSISTIR__ && window.__ACRED_PERSISTIR__(); } catch (x) {} }
  };
  const roles = () => { tiposDemo(); return (((window.__ACRED_ESTADO__ || {}).roles) || []); };
  const demoReg = () => { const v = roles().find((r) => r.code === TIPOS_DEMO[0][0]), d = roles().find((r) => r.code === TIPOS_DEMO[1][0]); const o = {}; if (v) o[v.code] = { cupo: 20, form: 'f1' }; if (d) o[d.code] = { cupo: 10, form: 'f4' }; return o; };
  const cfgTipos = (n = dueno()) => {
    let u = usuario(n);
    if (!u && n === 'Isa Pabon') { const dr = demoReg(); return Object.keys(dr).length ? Object.keys(dr).map((c) => ({ code: c, nombre: nomTipo(c), cupo: dr[c].cupo, form: dr[c].form })) : [{ code: '', nombre: 'Registro', cupo: 20, form: 'f1' }]; }
    if (!u) return [];
    // Datos de Isa guardados antes de este cambio (un solo tipo, sin «reg»): se lee con sus dos tipos de ejemplo.
    if (u.nombre === 'Isa Pabon' && (!u.reg || u.demoV !== 3)) { const dr = demoReg(), ks = Object.keys(dr); if (ks.length) return ks.map((c) => ({ code: c, nombre: nomTipo(c), cupo: dr[c].cupo, form: dr[c].form })); }
    const codes = [...new Set(Object.values(u.eventos || {}).flat())], r0 = u.reg || {};
    if (!codes.length) return [{ code: '', nombre: 'Registro', cupo: +u.cupos || 0, form: u.formulario || 'f1' }];
    return codes.map((c) => ({ code: c, nombre: nomTipo(c), cupo: r0[c] ? +r0[c].cupo || 0 : +u.cupos || 0, form: (r0[c] ? r0[c].form : u.formulario) || 'f1' }));
  };
  const formulario = () => { const c = cfgTipos()[0]; return c ? (formDe(c.form) || (window.ACRED_FORMS ? window.ACRED_FORMS.lista()[0] : null)) : null; };
  // De qué tipo es un registro: el que quedó guardado; los anteriores se ubican por su formulario.
  const tipoReg = (r, cs) => (r.tipo !== undefined ? r.tipo : ((cs.find((c) => c.form === r.formId) || cs[0] || {}).code || ''));
  // Tipo de acreditado de un registro (a quién se va a acreditar). La columna solo sale cuando el operador registra más de un tipo.
  const nombreTipoReg = (r) => { const cs = cfgTipos(), c = cs.find((x) => x.code === tipoReg(r, cs)); return c ? c.nombre : ''; };
  const conTipo = () => cfgTipos().length > 1;
  // Al aprobar todos los documentos el registro pasa de una vez a «Enviado a acreditar».
  const estadoDe = (r) => (r.enviado || !r.docs.length || r.docs.every((d) => d.estado === 'APROBADO') ? 'ENVIADO' : r.docs.some((d) => d.estado === 'RECHAZADO') ? 'RECHAZADO' : 'POR_REVISAR');
  const preguntasDe = (f) => (f ? f.preguntas : []);
  // Nombre = primer y segundo nombre + apellidos (en el orden del formulario); si el formulario trae «Nombre completo», ese.
  const nombresQ = (ps) => { const n = ps.filter((q) => q.tipo === 'abierta' && /(nombre|apellido)/i.test(q.texto) && !/documento/i.test(q.texto)); return n.length ? n : ps.filter((q) => q.tipo === 'abierta').slice(0, 1); };
  const docQ = (ps) => ps.find((q) => q.tipo === 'abierta' && /n[uú]mero de documento|documento|c[eé]dula|identi/i.test(q.texto));
  const tipoDocQ = (ps) => ps.find((q) => q.tipo === 'selector' && /tipo de documento/i.test(q.texto));
  const archivos = (ps) => ps.filter((q) => q.tipo === 'archivo');
  const fechaCorta = (t) => { const d = new Date(t), p = (n) => String(n).padStart(2, '0'); return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`; };
  const base = () => window.__BASE__ || '';
  const urlEnlace = (e) => `${location.origin}${base()}/registro.html?t=${e.token}`;
  // Un enlace por formulario (pedido de Danna, PR #4): quien lo abre se registra directo como el tipo de ese formulario, sin elegir.
  // Solo se genera si el formulario está publicado; el gestor lo ve y lo copia desde el perfil del operador.
  // Traspaso: el enlace es del formulario y del tipo, no de la persona. Si su operador se inactivó (o ya no tiene ese formulario) y otro operador
  // recibe el formulario, hereda el MISMO enlace (mismo código). Los registros que ya entraron se quedan con quien los recibió; los nuevos van al nuevo operador.
  const formsDeU = (u) => { if (u.nombre === 'Isa Pabon' && (!u.reg || u.demoV !== 3)) return ['f1', 'f4']; const ks = Object.keys(u.reg || {}); return ks.length ? ks.map((k) => u.reg[k].form) : [u.formulario || 'f1']; };
  const sinOperador = (e) => { let us = null; try { us = (JSON.parse(localStorage.getItem('naowee.acreditaciones.usuarios.v4') || 'null') || {}).usuarios; } catch (x) {} if (!us) return false; const u = us.find((x) => x.nombre === e.por); return !u || u.activo === false || !formsDeU(u).includes(e.formId); };
  const enlacesDe = (n = dueno()) => {
    const d = lee(); d.enlaces = d.enlaces || []; let cambio = false;
    const l = cupos(n).tipos.map((tp) => {
      const fo = formDe(tp.form), est = fo ? (window.ACRED_FORMS ? window.ACRED_FORMS.estado(fo.id) : 'PUBLICADO') : 'BORRADOR';
      let e = d.enlaces.slice().reverse().find((x) => x.por === n && x.formId === tp.form && x.expira > Date.now() && (x.tipos || []).length === 1 && x.tipos[0].code === tp.code);
      if (!e && fo && est === 'PUBLICADO') { const h = d.enlaces.slice().reverse().find((x) => x.por !== n && x.formId === tp.form && x.expira > Date.now() && (x.tipos || []).length === 1 && x.tipos[0].code === tp.code && sinOperador(x));
        if (h) { const snap0 = { nombre: fo.nombre, descripcion: fo.descripcion || '', preguntas: fo.preguntas }; h.heredado = (h.heredado || []).concat([{ de: h.por, a: n, el: Date.now() }]); h.por = n; h.form = snap0; h.tipos[0].form = snap0; e = h; cambio = true; } }
      if (!e && fo && est === 'PUBLICADO') { const snap = { nombre: fo.nombre, descripcion: fo.descripcion || '', preguntas: fo.preguntas }; e = { token: Math.random().toString(36).slice(2, 10), creado: Date.now(), expira: Date.now() + HORAS * 3600000, formId: fo.id, form: snap, tipos: [{ code: tp.code, nombre: tp.nombre, formId: fo.id, form: snap }], por: n }; d.enlaces.push(e); cambio = true; }
      return { tp, fo, est: est === 'PUBLICADO' ? '' : est, e: est === 'PUBLICADO' ? e : null, lleno: tp.lleno, vig: fo && window.ACRED_FORMS && window.ACRED_FORMS.vigencia ? window.ACRED_FORMS.vigencia(fo.id) : null };
    });
    if (cambio) guarda(d); return l;
  };
  const MES3 = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const diaCorto = (d) => `${+d.slice(8, 10)} ${MES3[+d.slice(5, 7) - 1]}`;
  // Estado de un enlace: si se puede copiar y qué dice la fila. Un enlace que aún no abre se copia (para compartirlo antes); uno cerrado, no.
  const estEnl = (x) => { const v = x.vig || {}, f = v.fase || 'SIN';
    const ok = !!x.e && !x.lleno && f !== 'CERRADO';
    const txt = ok ? (f === 'PENDIENTE' ? 'Abre el ' + diaCorto(v.desde) : f === 'ABIERTO' ? 'Recibiendo hasta el ' + diaCorto(v.hasta) : 'Recibiendo registros') : x.lleno ? 'Cupo completo' : x.fo && f === 'CERRADO' ? 'Cerrado el ' + diaCorto(v.hasta) : x.est === 'INACTIVO' ? 'Inactivo' : x.est ? 'En borrador' : 'Sin formulario';
    return { ok, txt }; };
  // Vigencia del formulario tal como la definió el gestor: «Del 20/12/2026 al 31/12/2026» o «Sin vencimiento». Sin formulario asignado no hay línea.
  const fechaLarga = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}`;
  const vigEnl = (x) => { if (!x.fo) return ''; const v = x.vig || {}; return `<small class="ish-enl__vig"><b>Vigencia:</b> ${v.expira && v.desde && v.hasta ? `del ${fechaLarga(v.desde)} al ${fechaLarga(v.hasta)}` : 'sin vencimiento'}</small>`; };
  const motivoEnl = (x) => (!x.fo ? 'Aún no tiene formulario asignado.' : x.vig && x.vig.fase === 'CERRADO' ? 'Cerrado: este formulario ya no recibe registros.' : x.est === 'INACTIVO' ? 'Inactivo: el gestor lo retiró del catálogo.' : x.est ? 'En borrador: el gestor aún no lo publica.' : 'Cupo lleno: este enlace ya no recibe registros.');
  const DM_EJ = ['Antioquia · Medellín', 'Valle del Cauca · Santiago de Cali', 'Atlántico · Barranquilla', 'Santander · Bucaramanga', 'Bogotá D.C. · Bogotá'];
  const crearRegistro = (d, f, via, resp, archivosSub) => {
    const ps = preguntasDe(f), dq = docQ(ps), tq = tipoDocQ(ps);
    d.seq++; const r = { id: 'r' + d.seq, nombre: nombresQ(ps).map((q) => String(resp[q.uid] || '').trim()).filter(Boolean).join(' ') || 'Sin nombre', doc: String((dq && resp[dq.uid]) || '').trim(), tipoDoc: (tq && resp[tq.uid]) || 'CC', via, formId: f.id, creado: ahora(), resp, enviado: false,
      docs: archivos(ps).filter((q) => archivosSub[q.uid]).map((q) => ({ uid: q.uid, nombre: q.texto, archivo: archivosSub[q.uid], estado: 'PENDIENTE', nota: '' })), traza: [] };
    r.traza.push({ cuando: ahora(), quien: via === 'Enlace' ? r.nombre : quien(), txt: via === 'Enlace' ? 'Se registró desde el enlace' : 'Registró a la persona' });
    if (r.docs.length) { r.traza.push({ cuando: ahora(), quien: via === 'Enlace' ? r.nombre : quien(), txt: `Cargó ${r.docs.length} ${r.docs.length === 1 ? 'documento' : 'documentos'}` }); r.traza.push({ cuando: ahora(), quien: 'Sistema', txt: 'Los documentos han sido puestos en revisión.' }); }
    d.registros.unshift(r); return r;
  };
  // Datos de ejemplo: registros de un operador externo con SU formulario. `estados[i]`: P por revisar, L listo, R rechazado, E enviado.
  const sembrarPara = (usuario, f, gente, estados, doc0, tipoR) => {
    if (!f) return; const d = lee();
    const ps = preguntasDe(f), nms = nombresQ(ps), dq = docQ(ps), ar = archivos(ps), ext = (q) => ((q.tipos || [])[0] || 'pdf');
    gente.forEach(([n, a, doc, via], i) => {
      const resp = {}, pn = n.split(' '), pa = a.split(' ');
      nms.forEach((q) => { const t = q.texto.toLowerCase(); resp[q.uid] = /segundo nombre/.test(t) ? pn[1] || '' : /segundo apellido/.test(t) ? pa[1] || '' : /apellido/.test(t) ? pa[0] : /nombre/.test(t) ? pn[0] : n + ' ' + a; });
      if (dq) resp[dq.uid] = doc;
      ps.forEach((q) => { if (q.geo === 'depmun') resp[q.uid] = DM_EJ[i % DM_EJ.length]; else if (q.tipo === 'selector' && q.opciones[0]) resp[q.uid] = /tipo de documento/i.test(q.texto) ? 'CC' : q.geo ? (q.geo === 'pais' ? 'Colombia' : q.opciones[0]) : q.opciones[i % q.opciones.length]; else if (q.tipo === 'abierta' && q.req && !resp[q.uid]) resp[q.uid] = q.geo === 'ciudad' ? 'Medellín' : q.formato === 'fecha' ? '2001-0' + (i + 1) + '-15' : q.formato === 'numero' ? String(300 + i) : q.texto; });
      const sub = {}; ar.forEach((q) => { sub[q.uid] = `${sinTildes(q.texto).replace(/\W+/g, '-')}-${i + 1}.${ext(q)}`; });
      const r = crearRegistro(d, f, via, resp, sub); r.usuario = usuario; if (tipoR !== undefined) r.tipo = tipoR;
      r.traza.forEach((t) => { if (t.quien === quien()) t.quien = via === 'Enlace' ? r.nombre : usuario; });
      const e = estados[i] || 'P';
      if (e === 'L' || e === 'E') { r.docs.forEach((x) => { x.estado = 'APROBADO'; }); r.traza.push({ cuando: ahora(), quien: usuario, txt: 'Aprobó todos los documentos' }); }
      if (e === 'R' && r.docs.length) { r.docs[r.docs.length - 1].estado = 'RECHAZADO'; r.docs[r.docs.length - 1].nota = 'El archivo no se lee completo. Súbelo de nuevo.'; r.traza.push({ cuando: ahora(), quien: usuario, txt: `Rechazó «${r.docs[r.docs.length - 1].nombre}»: ${r.docs[r.docs.length - 1].nota}` }); if (r.docs.length > 1) { r.docs[0].estado = 'APROBADO'; } }
      if (e === 'E') { r.enviado = true; r.traza.push({ cuando: ahora(), quien: usuario, txt: 'Mandó a acreditar' }); }
    });
    guarda(d);
  };
  const GENTE = [['Camila Andrea', 'Torres Mejía', '1040556601', 'Enlace'], ['Julián David', 'Castaño Ríos', '1040556602', 'Enlace'], ['Paula Andrea', 'Quintero Gil', '1040556603', 'Manual'], ['Sergio Nicolás', 'Bernal Peña', '1040556604', 'Enlace'], ['Daniela', 'Rojas Pardo', '1040556605', 'Manual']];
  const sembrar = () => {
    const cs = cfgTipos(), c1 = cs[0], f = formulario(); if (!f) return;
    if (!lee().registros.some((r) => (r.usuario || 'Isa Pabon') === dueno())) sembrarPara(dueno(), f, GENTE, ['P', 'P', 'P', 'E', 'R'], undefined, c1 && c1.code);
    // Isa también registra Personal médico, con otro formulario (f4: foto y certificación laboral): se siembran 3 registros de ese segundo tipo.
    const c2 = cs[1], f2 = c2 && formDe(c2.form), d = lee();
    if (dueno() === 'Isa Pabon' && c2 && f2 && !d.isa2) { d.isa2 = true; guarda(d); sembrarPara('Isa Pabon', f2, [['Ricardo', 'Salazar Toro', '1050607701', 'Manual'], ['Mónica', 'Duque Ayala', '1050607702', 'Enlace'], ['Esteban', 'Ruiz Cano', '1050607703', 'Enlace']], ['P', 'E', 'P'], undefined, c2.code); }
  };
  // Ejemplos de OTROS operadores externos (cada uno con su formulario) para el perfil y la gestión que ven el gestor y el operador de acreditaciones.
  const camilo2 = () => {
    // Camilo registra dos tipos con formularios distintos: se siembran también registros del segundo (entrenadores, con su formulario).
    try {
      const d2 = lee(), cam = (((JSON.parse(localStorage.getItem('naowee.acreditaciones.usuarios.v4') || 'null') || {}).usuarios) || []).find((x) => x.nombre === 'Camilo Duarte Ibáñez'), c2 = cam && cam.reg && Object.keys(cam.reg).find((c) => cam.reg[c].form === 'f5'), fE = formDe('f5');
      // Antes los entrenadores usaban f1 (el de voluntarios): se quitan esos registros y se siembran con su formulario, f5.
      if (d2.otros2 && !d2.otros3 && c2) { d2.registros = d2.registros.filter((r) => !(r.usuario === 'Camilo Duarte Ibáñez' && r.formId === 'f1')); d2.otros2 = false; guarda(d2); }
      if (!d2.otros2 && c2 && fE && d2.otros) { d2.otros2 = true; d2.otros3 = true; guarda(d2); sembrarPara('Camilo Duarte Ibáñez', fE, [['Hernán', 'Gallego Ruiz', '1030402301', 'Manual'], ['Lucía', 'Ospina Mesa', '1030402302', 'Enlace'], ['Tomás', 'Valencia Rey', '1030402303', 'Enlace']], ['P', 'E', 'P'], undefined, c2); }
    } catch (x) {}
  };
  const sembrarOtros = () => {
    camilo2();
    const d = lee(); if (d.otros) return; d.otros = true; guarda(d);
    const fs = window.ACRED_FORMS ? window.ACRED_FORMS.lista() : [], f2 = fs.find((x) => x.id === 'f2'), f3 = fs.find((x) => x.id === 'f3');
    sembrarPara('Marcela Ríos Salazar', f2, [['Andrea Carolina', 'Pineda Ruiz', '1020301101', 'Enlace'], ['Mauricio', 'Cárdenas Vega', '1020301102', 'Manual'], ['Luz Dary', 'Mejía Orozco', '1020301103', 'Enlace'], ['Felipe', 'Arango Sierra', '1020301104', 'Enlace'], ['Natalia', 'Posada Gil', '1020301105', 'Manual']], ['P', 'P', 'E', 'R', 'E']);
    sembrarPara('Camilo Duarte Ibáñez', f3, [['Wilson', 'Barrera Núñez', '1030402201', 'Manual'], ['Yeimy Paola', 'Cortés León', '1030402202', 'Enlace'], ['Edwin', 'Montoya Parra', '1030402203', 'Manual'], ['Karen Julieth', 'Sosa Rey', '1030402204', 'Enlace']], ['E', 'P', 'E', 'R']);
    camilo2();
  };
  // El gestor edita un formulario → los enlaces de ese formulario muestran la versión nueva (mismo enlace, mismo código).
  const actualizarEnlaces = (id) => { const f = formDe(id); if (!f) return; const d = lee(); let c = false; const snap = { nombre: f.nombre, descripcion: f.descripcion || '', preguntas: f.preguntas };
    (d.enlaces || []).forEach((x) => { if (x.formId === id) { x.form = snap; (x.tipos || []).forEach((t) => { if (t.formId === id) t.form = snap; }); c = true; } }); if (c) guarda(d); };
  window.ACRED_EXTERNO = { actualizarEnlaces, traspasar: () => { try { (((JSON.parse(localStorage.getItem('naowee.acreditaciones.usuarios.v4') || 'null') || {}).usuarios) || []).filter((u) => u.perfil === 'externo' && u.activo !== false).forEach((u) => enlacesDe(u.nombre)); } catch (x) {} }, sembrar, sembrarOtros, tiposDemo, nRegistros: (n, code) => { const x = cupos(n).tipos.find((y) => y.code === code); return x ? x.n : 0; }, enlacesDe: (n) => enlacesDe(n), urlEnlace, motivoEnl, estEnl, vigEnl, abrirDe: (nombre, id) => { window.__EXT_OWNER__ = nombre; window.__EXT_OPEN__ = id || null; history.pushState(null, '', location.pathname + location.search + '#/registros'); window.dispatchEvent(new PopStateEvent('popstate')); } };

  // ── Estado de la vista ─────────────────────────────────────────────────────
  const S = { tab: 'POR_REVISAR', fe: '', pv: true, nt: {}, q: '', pag: 1, sel: {}, det: '', dsel: '', dtab: 'doc', dr: {}, dsl: {}, zoom: 100, aviso: '' };
  let cont = null, modalEl = null, M = null, opener = null, tAv = null;
  const lista = (n = dueno()) => lee().registros.filter((r) => !r.propio && (r.usuario || 'Isa Pabon') === n);
  // Cupos: tope opcional de personas que el operador puede registrar (a mano o por enlace); al llenarlos se bloquea el registro.
  // Isa Pabon (la persona de ejemplo) trae 20 cupos aunque «Usuarios» no se haya abierto aún y su registro no exista.
  const cupos = (n = dueno()) => {
    const cs = cfgTipos(n), ls = lista(n), tipos = cs.map((c) => { const n = ls.filter((r) => tipoReg(r, cs) === c.code).length; return { code: c.code, nombre: c.nombre, form: c.form, max: c.cupo, n, lleno: c.cupo > 0 && n >= c.cupo, libres: c.cupo > 0 ? Math.max(0, c.cupo - n) : null }; });
    const limitados = tipos.filter((x) => x.max > 0);
    return { tipos, max: limitados.length === tipos.length ? limitados.reduce((s, x) => s + x.max, 0) : 0, n: limitados.reduce((s, x) => s + x.n, 0), lleno: tipos.length > 0 && tipos.every((x) => x.lleno) };
  };
  const por = (id) => lista().find((r) => r.id === id);
  // Eliminar un registro libera su cupo. Solo antes de mandarla a acreditar; después hay que hablar con el coordinador.
  const puedeBorrar = (r) => dueno() === quien() && !r.propio;
  const borrarBtn = (r) => { if (!puedeBorrar(r)) return ''; return estadoDe(r) === 'ENVIADO'
    ? `<span class="ish-ext-del ish-ext-del--off">${ico('delete', 'Ya la mandaste a acreditar. Para quitarla, habla con el coordinador.', 'disabled aria-disabled="true"')}</span>`
    : `<span class="ish-ext-del">${ico('delete', 'Eliminar el registro de ' + r.nombre + ' (libera el cupo)', `data-eliminar="${r.id}" data-key="del-${r.id}"`)}</span>`; };
  const aviso = (t) => { S.aviso = t; clearTimeout(tAv); tAv = setTimeout(() => { S.aviso = ''; document.querySelectorAll('.ish-ext .ish-guardado').forEach((e) => { e.textContent = ''; }); }, 3500); document.querySelectorAll('.ish-ext .ish-guardado').forEach((e) => { e.textContent = t; }); };
  const SVG_LINK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>';
  const SVG_FL = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  const SVG_ATRAS = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>';
  const SVG_COPY = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
  const badge = (m, k) => { const [t, th2] = m[k] || [k, 'neutral']; return `<span class="nwt-badge nwt-badge--vignette" role="status" nwt-theme="${th2}" nwt-size="medium" nwt-variant="quiet"><div class="nwt-badge__content"><div class="nwt-badge__label">${esc(t)}</div></div></span>`; };
  const cuenta = (k) => lista().filter((r) => tabDe(estadoDe(r)) === k || estadoDe(r) === k).length;
  const encaja = (r) => { const q = sinTildes(S.q.trim()); return !q || sinTildes(r.nombre + ' ' + r.doc).includes(q); };

  // ── Lista ──────────────────────────────────────────────────────────────────
  const ajeno = () => dueno() !== quien(), usuarioId = () => { try { return ((JSON.parse(localStorage.getItem('naowee.acreditaciones.usuarios.v4') || 'null') || {}).usuarios || []).find((x) => x.nombre === dueno()).id; } catch (x) { return 0; } };
  const cabecera = (f) => `<div class="nws-access-permissions__header"><div class="nws-access-permissions__description">${ajeno() ? `<nav class="ish-crumb" aria-label="Ruta"><a href="#" data-al-perfil data-key="alperfil">${esc(dueno())}</a>${SVG_FL}<b aria-current="page">Registros</b></nav>` : ''}<span class="nwt-h5-font-bold">${ajeno() ? 'Registros de ' + esc(dueno()) : 'Registros'}</span><small class="nwt-smalltext-font-regular">${ajeno() ? 'Personas que registró' : 'Personas que registras'} para el evento${f ? (cfgTipos().length > 1 ? ' con el formulario de cada tipo' : ` con el formulario «${esc(f.nombre)}»`) : ''}. Revisa su documentación${ajeno() ? '' : ' y mándalas a acreditar'}.</small></div>` +
    `<div class="nws-access-permissions__actions"><span class="ish-guardado" role="status" aria-live="polite">${esc(S.aviso)}</span>${btn('mute', 'data-enlace data-key="enlace"', 'Enlaces de registro')}${btn('loud', `data-nuevo data-key="nuevo"${cupos().lleno ? ' disabled' : ''}`, '+ Registrar acreditado')}${ajeno() ? `<a href="#" class="ish-atras" data-al-perfil data-key="alperfil2">${SVG_ATRAS}Volver al perfil</a>` : ''}</div></div>`;
  const vacio = (f) => `<div class="nwt-card" nwt-variant="quiet" nwt-size="medium"><div class="nwt-card__body"><div class="nwt-card__content"><div class="ish-ext-vacio"><span class="ish-ext-vacio__i">${SVG_LINK.replace('width="18" height="18"', 'width="32" height="32"')}</span><h3>Aún no has registrado a nadie</h3><p>Registra a tus acreditados a mano con el formulario de cada tipo que te asignó el gestor, o comparte un enlace para que se registren ellos mismos, sin iniciar sesión.</p></div></div></div></div>`;
  // Cupos por tipo: una barra de progreso del SDK por cada tipo (cuántos lleva registrados y cuántos le quedan).
  const cuposCard = () => {
    const cs = cupos(); if (!cs.tipos.some((x) => x.max)) return '';
    const ens = enlacesDe(dueno());
    const vigDeTipo = (x) => { const l = ens.find((y) => y.fo && (x.code ? y.tp.code === x.code : true)); return l ? vigEnl(l).replace('ish-enl__vig', 'ish-cupo__vig').replace(/del (\S+) al (\S+)/, '$1 – $2') : ''; };
    return `<div class="ish-ext-cupos ish-cupos${cs.lleno ? ' lleno' : ''}" role="status" aria-label="Cupos de registro"><span class="ish-cupos__h">Cupos de registro</span><div class="ish-cupos__g">` +
      cs.tipos.map((x) => { const pct = x.max ? Math.min(100, Math.round((x.n / x.max) * 100)) : 0;
        return `<div class="ish-cupo${x.lleno ? ' lleno' : ''}"><div class="ish-cupo__t"><span>${esc(x.code || cs.tipos.length === 1 ? (x.code ? x.nombre : 'Cupos') : x.nombre)}</span><b>${x.max ? `${x.n} de ${x.max}` : `${x.n} · sin límite`}</b></div>` +
          (x.max ? `<div class="nwt-progress-bar" nwt-size="medium" role="progressbar" aria-valuemin="0" aria-valuemax="${x.max}" aria-valuenow="${x.n}"><div class="nwt-progress-bar__track"><div class="nwt-progress-bar__fill" style="width:${pct}%"></div></div></div>` : '') + vigDeTipo(x) + '</div>'; }).join('') + '</div></div>';
  };
  // KPIs y cupos en una sola card: a la izquierda los conteos por estado y a la derecha las barras de cupos.
  const resumen = () => { const cc = cuposCard(); return cc ? `<div class="ish-ext-resumen">${kpis()}${cc}</div>` : kpis(); };
  const kpis = () => `<div class="ish-ext-kpis">${KPIS.map(([k, t]) => `<div class="ish-ext-kpi"><span class="ish-ext-kpi__v">${cuenta(k)}</span><span class="ish-ext-kpi__t">${t}</span></div>`).join('')}</div>`;
  const dibujarL = () => {
    const f = formulario(), todos = lista();
    if (!todos.length) { cont.innerHTML = `<section class="nws-access-permissions ish-perms ish-entrega ish-ext">${cabecera(f)}${f ? cuposCard() + vacio(f) : alerta('caution', 'El gestor aún no te asignó un formulario de registro.')}</section>`; return; }
    const aprob = S.tab === 'APROBADOS', fl = todos.filter((r) => tabDe(estadoDe(r)) === S.tab && (!aprob || !S.fe || estadoDe(r) === S.fe) && encaja(r)), TAM = H.UI().TAM, pags = Math.max(1, Math.ceil(fl.length / TAM)); if (S.pag > pags) S.pag = pags;
    const pg = fl.slice((S.pag - 1) * TAM, S.pag * TAM), listosFl = fl.filter((r) => estadoDe(r) === 'LISTO'), marcados = listosFl.filter((r) => S.sel[r.id]).map((r) => r.id);
    const fila = (r) => { const ap = r.docs.filter((x) => x.estado === 'APROBADO').length, lis = estadoDe(r) === 'LISTO';
      return `<tr class="nwt-datatable__record">` +
        td(conTipo() ? 'nwt-width-xs-17-5' : 'nwt-width-xs-22-5', `<div class="ish-lote-c"><span class="nwt-text-font-medium">${esc(r.nombre)}</span><small class="nwt-smalltext-font-regular ish-cert-sub">${esc(r.tipoDoc + ' ' + r.doc)}</small></div>`) +
        (conTipo() ? td('nwt-width-xs-12-5', `<span class="ish-tipo-pill">${esc(nombreTipoReg(r))}</span>`) : '') + td(conTipo() ? 'nwt-width-xs-7-5' : 'nwt-width-xs-10', esc(r.via)) + td(conTipo() ? 'nwt-width-xs-15' : 'nwt-width-xs-17-5', r.docs.length ? `${ap} de ${r.docs.length} aprobados` : 'Sin documentos') + td(conTipo() ? 'nwt-width-xs-15' : 'nwt-width-xs-17-5', `<div class="ish-cert-est">${badge(ESTADOS, estadoDe(r))}</div>`) + td(conTipo() ? 'nwt-width-xs-10' : 'nwt-width-xs-12-5', esc(r.creado.slice(0, 10))) +
        td(conTipo() ? 'nwt-width-xs-22-5' : 'nwt-width-xs-20', `<div class="ish-ext-acc"><button type="button" class="ish-ext-rev" data-abrir="${r.id}" data-key="ab-${r.id}" aria-label="Revisar a ${esc(r.nombre)}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>Revisar</span></button>${borrarBtn(r)}</div>`) + `</tr>`; };
    const cuerpo = pg.length ? tabla(th(conTipo() ? 'nwt-width-xs-17-5' : 'nwt-width-xs-22-5', 'Persona') + (conTipo() ? th('nwt-width-xs-12-5', 'Tipo') : '') + th(conTipo() ? 'nwt-width-xs-7-5' : 'nwt-width-xs-10', 'Vía') + th(conTipo() ? 'nwt-width-xs-15' : 'nwt-width-xs-17-5', 'Documentos') + th(conTipo() ? 'nwt-width-xs-15' : 'nwt-width-xs-17-5', 'Estado') + th(conTipo() ? 'nwt-width-xs-10' : 'nwt-width-xs-12-5', 'Registrado') + th(conTipo() ? 'nwt-width-xs-22-5' : 'nwt-width-xs-20', ''), pg.map(fila).join('')) + H.UI().paginador(S.pag, pags)
      : H.UI().vacioHTML(!!(S.q || S.fe), 'No hay registros en esta pestaña.', 'Nadie coincide con la búsqueda.');
    cont.innerHTML = `<section class="nws-access-permissions ish-perms ish-entrega ish-ext">${cabecera(f)}${resumen()}<div class="ish-tabs"><div class="nwt-tabs"><div class="nwt-tabs__list" role="tablist" aria-label="Estado de los registros"><div class="nwt-tabs__divider"></div>` +
      TABS.map(([k, t]) => `<button type="button" role="tab" class="nwt-tabs__tab nwt-tabs__tab--auto${S.tab === k ? ' nwt-tabs__tab--active' : ''}" aria-selected="${S.tab === k}" data-tab="${k}" data-key="tab-${k}"><span class="nwt-tabs__label"><span class="nwt-tabs__label-text">${t} (${cuenta(k)})</span></span></button>`).join('') + `<span class="nwt-tabs__indicator" aria-hidden="true"></span></div></div></div>` +
      `<div class="nwt-card" nwt-variant="quiet" nwt-size="medium"><div class="nwt-card__body"><div class="nwt-card__content"><div class="ish-filtros">${buscador('Buscar por nombre o documento', 'data-bq', S.q, 'Buscar registros')}</div>${cuerpo}</div></div></div></section>`;
    const x = cont.querySelector('[data-marca-todos]'); if (x && marcados.length && marcados.length < listosFl.length) x.indeterminate = true;
  };

  // ── Detalle (revisión documental) ──────────────────────────────────────────
  const docEst = (r, d) => (S.dr[d.uid] ? S.dr[d.uid].e : d.estado);
  const editable = (r) => !r.enviado && r.docs.some((d) => d.estado === 'PENDIENTE');
  const ICO_DOC = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#a0a3bd" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/></svg>';
  const ICO_BAN = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/></svg>';
  const visor = (r, d) => `<div class="ish-ext-vw"><div class="ish-ext-vw__bar"><span class="nwt-smalltext-font-regular ish-cert-sub">${esc(d.archivo)}</span><span class="ish-ext-vw__a">${ico('zoom-in', 'Acercar', 'data-zoom="1" data-key="z-in"')}${ico('zoom-out', 'Alejar', 'data-zoom="-1" data-key="z-out"')}${ico('download', 'Descargar documento', `data-bajar="${d.uid}" data-key="z-dl"`)}</span></div>` +
    `<div class="ish-ext-vw__st"><div class="ish-ext-doc" style="transform:scale(${S.zoom / 100})"><b>${esc(d.nombre.toUpperCase())}</b><span>${esc(d.archivo)}</span><span>${esc(r.nombre)} · ${esc(r.tipoDoc + ' ' + r.doc)}</span><i class="ph"></i><i class="ln" style="top:76px;width:120px"></i><i class="ln" style="top:90px;width:90px"></i><i class="ln" style="top:104px;width:110px"></i></div></div></div>`;
  // Historial del registro (como en Incentivos): riel con ícono, título, descripción, fecha y quién lo hizo.
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const fechaH = (c) => { const m = /^(\d+)\/(\d+)\/(\d+)\s+(\d+:\d+)/.exec(c || ''); return m ? `${+m[1]} ${MES[+m[2] - 1]} ${m[3]} ${m[4]}` : c; };
  const iniciales = (n) => String(n).split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0]).join('').toUpperCase();
  const ICO_H = (k) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/>${k === 'ok' ? '<path d="m9 14.5 2 2 4-4"/>' : k === 'no' ? '<path d="m9.5 12.5 5 5M14.5 12.5l-5 5"/>' : '<circle cx="12" cy="15" r="1.6"/>'}</svg>`;
  const evento = (t, r) => {
    let m;
    if (/^Se registró|^Registró a/.test(t.txt)) return ['Registro creado', `Se registró a <b>${esc(r.nombre)}</b> con el formulario.`, 'pend'];
    if ((m = /^Cargó (\d+)/.exec(t.txt))) return ['Enviado', `El formulario con documentos ${r.docs.map((d) => `<b>${esc(d.archivo)}</b>`).join(', ')} ha sido enviado exitosamente.`, 'ok'];
    if (/^Los documentos han sido/.test(t.txt)) return ['Pendiente en revisión', 'Los documentos han sido puestos en revisión.', 'pend'];
    if ((m = /^Aprobó «(.+)»/.exec(t.txt))) return ['Aprobado', `El documento <b>${esc(m[1])}</b> fue aprobado.`, 'ok'];
    if ((m = /^Rechazó «(.+?)»: (.*)$/.exec(t.txt))) return ['Rechazado', `El documento <b>${esc(m[1])}</b> fue rechazado: ${esc(m[2])}`, 'no'];
    if (/^Mandó a acreditar/.test(t.txt)) return ['Enviado a acreditar', 'El registro pasó a «Gestión de acreditables».', 'ok'];
    if (/^Volvió a cargar/.test(t.txt)) return ['Nueva carga', 'La persona volvió a cargar los documentos rechazados.', 'pend'];
    return [t.txt, '', 'pend'];
  };
  const historial = (r) => { const l = r.traza.slice().reverse(); return `<div class="ish-tl">${l.map((t, i) => { const [ti, de, k] = evento(t, r), sis = t.quien === 'Sistema' || t.quien !== r.nombre;
    return `<div class="ish-tl__r"><div class="ish-tl__rail"><span class="ish-tl__ico ish-tl__ico--${k}">${ICO_H(k)}</span>${i < l.length - 1 ? '<span class="ish-tl__line"></span>' : ''}</div><div class="ish-tl__m"><div class="ish-tl__t">${esc(ti)}</div><div class="ish-tl__d">${de}</div></div><div class="ish-tl__w"><div class="ish-tl__when">${esc(fechaH(t.cuando))}</div><div class="ish-tl__who">${esc(t.quien)}</div></div><span class="ish-tl__av ish-tl__av--${sis ? 'rev' : 'ben'}" aria-hidden="true">${esc(t.quien === 'Sistema' ? 'S' : iniciales(t.quien))}</span></div>`; }).join('')}</div>`; };
  const dibujarD = (foco) => {
    const r = por(S.det); if (!r) { S.det = ''; return dibujarL(); }
    if (!S.dsel || !r.docs.some((d) => String(d.uid) === String(S.dsel))) S.dsel = r.docs[0] ? String(r.docs[0].uid) : '';
    const ed = editable(r), sel = r.docs.find((d) => String(d.uid) === String(S.dsel)), est = estadoDe(r), sinDecidir = r.docs.filter((d) => d.estado === 'PENDIENTE' && !S.dr[d.uid]).length;
    const todoOk = ed && sinDecidir === 0 && r.docs.every((d) => docEst(r, d) === 'APROBADO'), marcados = r.docs.filter((d) => S.dsl[d.uid]), decidibles = r.docs.filter((d) => d.estado === 'PENDIENTE'), fecha = r.creado.slice(0, 10);
    // Con más de un documento por decidir aparece la casilla para elegir varios (aprobarlos de una vez).
    const multi = ed && r.docs.filter((d) => d.estado === 'PENDIENTE').length > 1, nDec = r.docs.filter((d) => d.estado === 'PENDIENTE');
    const fila = (d) => { const e = docEst(r, d), dec = d.estado === 'PENDIENTE' && ed;
      return `<tr class="nwt-datatable__record ish-fila-ext${String(d.uid) === String(S.dsel) ? ' on' : ''}${S.dsl[d.uid] ? ' marcada' : ''}" data-doc="${d.uid}" tabindex="0">` + (multi ? td('nwt-width-xs-7-5', dec ? `<label class="ish-chk"><input type="checkbox" data-dmarca="${d.uid}" data-key="dm-${d.uid}"${S.dsl[d.uid] ? ' checked' : ''} aria-label="Marcar ${esc(d.nombre)}"></label>` : '') : '') +
        td(multi ? 'nwt-width-xs-37-5' : 'nwt-width-xs-45', `<div class="ish-ext-fd"><svg class="ish-ext-fi" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/></svg><span class="nwt-text-font-medium">${esc(d.nombre)}</span></div>`) + td('nwt-width-xs-27-5', badge(DOCS, e)) + td('nwt-width-xs-27-5', esc(fecha)) + `</tr>`; };
    const marcados2 = nDec.filter((d) => S.dsl[d.uid]);
    const chkTodos = `<label class="ish-chk"><input type="checkbox" data-dmarca-todos data-key="dmt" aria-label="Marcar todos"${marcados2.length && marcados2.length === nDec.length ? ' checked' : ''}></label>`;
    const dr = sel && S.dr[sel.uid], dec = sel && sel.estado === 'PENDIENTE' && ed, nota = sel ? (dr ? dr.nota : (S.nt[sel.uid] || '')) : '';
    const req = sel ? `<div class="ish-ext-rq"><span>Documento</span><span>Estado</span><span>Acciones</span></div><div class="ish-ext-rqr"><span>${esc(sel.nombre)}</span>${badge(DOCS, docEst(r, sel))}<span class="ish-ext-dec">${dec ? `<span class="ish-ext-no${dr && dr.e === 'RECHAZADO' ? ' on' : ''}"><span class="nwt-icon-button" nwt-variant="mute" nwt-size="medium"><button type="button" class="nwt-icon-button__content" aria-label="Rechazar ${esc(sel.nombre)}" title="Rechazar" data-rechazar="${sel.uid}" data-key="re-${sel.uid}"><div class="nwt-icon">${ICO_BAN}</div></button></span></span><span class="ish-ext-ok${dr && dr.e === 'APROBADO' ? ' on' : ''}">${ico('check', 'Aprobar ' + sel.nombre, `data-aprobar="${sel.uid}" data-key="ap-${sel.uid}"`)}</span>` : ''}</span></div>` +
      `<div class="ish-ext-nota${dr && dr.err ? ' bad' : ''}"><label for="ish-nota">Nota</label><textarea id="ish-nota" data-nota="${sel.uid}" data-key="nota" placeholder="Motivo del rechazo: explica qué debe corregir la persona."${dec ? '' : ' disabled'}>${esc(sel.estado === 'RECHAZADO' ? sel.nota : nota)}</textarea><span class="ish-ext-err">Escribe el motivo del rechazo.</span></div>` +
      `<div class="ish-ext-pv"><button type="button" class="ish-ext-pv__h" data-pv aria-expanded="${S.pv}" data-key="pv"><span>Previsualización del documento</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="transform:rotate(${S.pv ? 0 : 180}deg)"><path d="m6 15 6-6 6 6"/></svg></button>${S.pv ? `<div class="ish-ext-pv__b">${visor(r, sel)}</div>` : ''}</div>` : '<p class="nwt-smalltext-font-regular ish-cert-sub">Esta persona no cargó documentos.</p>';
    const traza = historial(r);
    cont.innerHTML = `<section class="nws-access-permissions ish-perms ish-entrega ish-ext"><div class="nws-access-permissions__header"><div class="nws-access-permissions__description"><nav class="ish-crumb" aria-label="Ruta"><a href="#" data-volver data-key="volver">${ajeno() ? esc(dueno()) : 'Registros'}</a><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg><b aria-current="page">Revisión</b></nav><div class="ish-ext-nom"><span class="nwt-h5-font-bold">${esc(r.nombre)}</span>${conTipo() ? `<span class="ish-tipo-pill">${esc(nombreTipoReg(r))}</span>` : ''}${badge(ESTADOS, est)}</div><small class="nwt-smalltext-font-regular">${esc((r.tipoDoc + ' ' + r.doc).trim())} · Registrado ${esc(r.via === 'Enlace' ? 'desde el enlace' : r.via === 'Mi perfil' ? 'desde su perfil' : 'a mano')} el ${esc(r.creado)}</small></div>` +
      `<div class="nws-access-permissions__actions"><span class="ish-guardado" role="status" aria-live="polite">${esc(S.aviso)}</span>${est === 'LISTO' ? btn('loud', `data-mandar="${r.id}" data-key="mandar"`, 'Mandar a acreditar') : ''}${est === 'RECHAZADO' ? btn('mute', `data-recarga="${r.id}" data-key="recarga"`, 'Simular nueva carga') : ''}${puedeBorrar(r) && est !== 'ENVIADO' ? btn('mute', `data-eliminar="${r.id}" data-key="eliminar"`, 'Eliminar registro') : ''}<a href="#" class="ish-atras" data-volver data-key="volver2"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>${ajeno() ? 'Volver al perfil' : 'Volver a la lista'}</a></div></div>` +
      `<div class="ish-ext-split"><div class="ish-ext-split__l">` +
      (multi ? `<div class="ish-ext-bulk${marcados2.length && marcados2.length === nDec.length ? '' : ' oculto'}">${btn('mute', `data-rechazar-sel data-key="rcs"${marcados2.length ? '' : ' disabled'}`, marcados2.length && marcados2.length === nDec.length ? 'Rechazar todos' : marcados2.length ? `Rechazar (${marcados2.length})` : 'Rechazar todos', 'small').replace('nwt-button"', 'nwt-button ish-bulk-no"')}${btn('mute', `data-aprobar-sel data-key="aps"${marcados2.length ? '' : ' disabled'}`, marcados2.length && marcados2.length === nDec.length ? 'Aprobar todos' : marcados2.length ? `Aprobar (${marcados2.length})` : 'Aprobar todos', 'small').replace('nwt-button"', 'nwt-button ish-bulk-ok"')}</div>` : '') +
      (r.docs.length ? tabla((multi ? th('nwt-width-xs-7-5', chkTodos) : '') + th(multi ? 'nwt-width-xs-37-5' : 'nwt-width-xs-45', 'Documento') + th('nwt-width-xs-27-5', 'Estado') + th('nwt-width-xs-27-5', 'Fecha de cargue'), r.docs.map(fila).join('')) : H.UI().vacioHTML(false, 'Sin documentos para revisar.', '')) + `</div>` +
      `<div class="ish-ext-split__r"><div class="ish-ext-split__t">Detalle del documento</div><div class="ish-tabs ish-tabs--par"><div class="nwt-tabs"><div class="nwt-tabs__list" role="tablist" aria-label="Detalle"><div class="nwt-tabs__divider"></div>${[['doc', 'Requerimientos'], ['traza', 'Historial']].map(([k, t]) => `<button type="button" role="tab" class="nwt-tabs__tab nwt-tabs__tab--auto${S.dtab === k ? ' nwt-tabs__tab--active' : ''}" aria-selected="${S.dtab === k}" data-dtab="${k}" data-key="dt-${k}"><span class="nwt-tabs__label"><span class="nwt-tabs__label-text">${t}</span></span></button>`).join('')}<span class="nwt-tabs__indicator" aria-hidden="true"></span></div></div></div>` +
      `<div class="ish-ext-split__c">${S.dtab === 'traza' ? traza : req}</div>` +
      (ed ? `<div class="ish-ext-split__f"><span class="nwt-smalltext-font-regular ish-cert-sub">Documentos sin decidir: ${sinDecidir}</span>${btn('loud', `data-enviar-rev data-key="enviar"${sinDecidir ? ' disabled' : ''}`, todoOk ? 'Enviar a acreditar' : 'Enviar')}</div>` : '') + `</div></div></section>`;
    const e = foco && cont.querySelector(`[data-key="${foco}"]`); if (e) e.focus();
  };
  // Marcar documentos actualiza la tabla en el lugar (sin redibujar): filas, casilla general y barra de acciones con transición suave.
  const pintaSel = () => {
    const r = por(S.det); if (!r || !cont) return;
    const nDec = r.docs.filter((d) => d.estado === 'PENDIENTE'), n = nDec.filter((d) => S.dsl[d.uid]).length;
    cont.querySelectorAll('tr[data-doc]').forEach((tr) => { const on = !!S.dsl[tr.dataset.doc], c = tr.querySelector('[data-dmarca]'); tr.classList.toggle('marcada', on); if (c) c.checked = on; });
    const t = cont.querySelector('[data-dmarca-todos]'); if (t) t.checked = n > 0 && n === nDec.length;
    const barra = cont.querySelector('.ish-ext-bulk'); if (!barra) return;
    const todos = n > 0 && n === nDec.length; barra.classList.toggle('oculto', !todos);
    const txt = (sel, base) => { const b = barra.querySelector(sel); if (!b) return; b.disabled = !todos; const c = b.querySelector('.nwt-button__content'); if (c) c.textContent = base + ' todos'; };
    txt('[data-rechazar-sel]', 'Rechazar'); txt('[data-aprobar-sel]', 'Aprobar');
  };
  const dibuja = (foco) => (S.det ? dibujarD(foco) : dibujarL());

  // ── Modales ────────────────────────────────────────────────────────────────
  const montar = (html, foco) => { const rep = !!modalEl, bd = rep && modalEl.querySelector('.nws-access-permission-modal__body'), sc = bd ? bd.scrollTop : 0; if (modalEl) modalEl.remove(); modalEl = document.createElement('div'); modalEl.id = 'ish-modal-externo'; if (rep) modalEl.className = 'ish-sin-anim'; modalEl.innerHTML = html; document.body.append(modalEl); if (rep) { const b2 = modalEl.querySelector('.nws-access-permission-modal__body'); if (b2) b2.scrollTop = sc; } const e = foco && modalEl.querySelector(`[data-key="${foco}"]`); (e || modalEl.querySelector('input,select,textarea,button')).focus(); };
  const cerrar = () => { if (modalEl) { modalEl.remove(); modalEl = null; } M = null; if (opener && document.contains(opener)) opener.focus(); };
  const exito = (titulo, texto, pie) => montar(modalBase(`<div class="ish-exito"><span class="ish-exito__i">${CHK}</span><h3>${esc(titulo)}</h3><p>${texto}</p></div>`, pie || btn('loud', 'data-cerrar', 'Cerrar', 'large'), ''));
  // Pregunta predeterminada «Departamento y municipio»: se guarda como «Departamento · Municipio»; el departamento elegido a medias queda en M.resp['d' + uid].
  const dmSplit = (v) => { const a = String(v || '').split(' · '); return [a[0] || '', a[1] || '']; };
  const campoDM = (q, v, er, req, sub) => {
    const COL = window.ACRED_COL || {}, [d0, mun] = dmSplit(v), dep = d0 || M.resp['d' + q.uid] || '', ops = (dep && COL[dep]) || [];
    const sel = (k, rot, ph, os, val, off) => `<div class="naotech-col--1"><div class="nwt-dropdown ish-sel ish-sel--full"><div class="nwt-input-box${off ? ' nwt-input-box--disabled' : ''}"><div class="nwt-input-box__content"><label class="nwt-input-box__label" for="q-${q.uid}-${k}">${rot}</label><div class="nwt-input-box__control"><div class="nwt-dropdown__content"><select id="q-${q.uid}-${k}" class="ish-sel__in" data-dm="${q.uid}|${k}" data-key="q-${q.uid}-${k}"${off ? ' disabled' : ''}><option value=""${val ? '' : ' selected'} disabled>${ph}</option>${os.map((o) => `<option${val === o ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select><div class="nwt-dropdown__chevron" aria-hidden="true"><div class="nwt-icon"><i class="naotech-icon-chevron-down"></i></div></div></div></div></div></div></div></div>`;
    return `<div class="ish-dm"><span class="nwt-text-font-medium">${esc(q.texto)}${req}</span>${sub}<div class="naotech-grid naotech-grid--2">${sel('d', 'Departamento', 'Seleccionar', Object.keys(COL), dep, false)}${sel('m', 'Municipio o ciudad', dep ? 'Seleccionar' : 'Primero elige el departamento', ops, mun, !dep)}</div>${er}</div>`;
  };
  const campoQ = (q) => `<div class="ish-ext-c${q.geo === 'depmun' ? ' ish-ext-c--w' : ''}">${campoQ0(q)}</div>`;
  const campoQ0 = (q) => {
    const COL = window.ACRED_COL || {};
    if (q.geo === 'pais') M.resp[q.uid] = 'Colombia';
    const v = M.resp[q.uid] || '', er = M.ver && M.err[q.uid] ? `<p class="ish-err" data-err>${esc(M.err[q.uid])}</p>` : '', req = q.req ? '<span class="nwt-input-box__required">*</span>' : '', sub = q.sub ? `<small class="nwt-smalltext-font-regular ish-cert-sub">${esc(q.sub)}</small>` : '';
    if (q.geo === 'pais') return `<div class="nwt-text-field"><div class="nwt-input-box"><div class="nwt-input-box__content"><label class="nwt-input-box__label">${esc(q.texto)}${req}</label><div class="nwt-input-box__control"><input class="nwt-text-field__input" type="text" value="Colombia" disabled aria-disabled="true" data-key="q-${q.uid}"></div></div></div></div>`;
    if (q.geo === 'depmun') return campoDM(q, v, er, req, sub);
    if (q.geo === 'ciudad') { const dq = preguntasDe(M.f).find((x) => x.geo === 'depto'), dep = dq && M.resp[dq.uid], ops = (dep && COL[dep]) || []; return `<div class="nwt-dropdown ish-sel ish-sel--full"><div class="nwt-input-box${dep ? '' : ' nwt-input-box--disabled'}"><div class="nwt-input-box__content"><label class="nwt-input-box__label" for="q-${q.uid}">${esc(q.texto)}${req}</label><div class="nwt-input-box__control"><div class="nwt-dropdown__content"><select id="q-${q.uid}" class="ish-sel__in" data-q="${q.uid}" data-key="q-${q.uid}"${dep ? '' : ' disabled'}><option value=""${v ? '' : ' selected'} disabled>${dep ? 'Seleccionar' : 'Primero elige el departamento'}</option>${ops.map((c) => `<option${v === c ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select><div class="nwt-dropdown__chevron" aria-hidden="true"><div class="nwt-icon"><i class="naotech-icon-chevron-down"></i></div></div></div></div></div></div></div>${er}`; }
    if (q.tipo === 'selector') return `<div class="nwt-dropdown ish-sel ish-sel--full"><div class="nwt-input-box"><div class="nwt-input-box__content"><label class="nwt-input-box__label" for="q-${q.uid}">${esc(q.texto)}${req}</label><div class="nwt-input-box__control"><div class="nwt-dropdown__content"><select id="q-${q.uid}" class="ish-sel__in" data-q="${q.uid}" data-key="q-${q.uid}"><option value=""${v ? '' : ' selected'} disabled>Seleccionar</option>${q.opciones.map((o) => `<option${v === o ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select><div class="nwt-dropdown__chevron" aria-hidden="true"><div class="nwt-icon"><i class="naotech-icon-chevron-down"></i></div></div></div></div></div></div></div>${er}`;
    if (q.tipo === 'archivo') { const a = M.arch[q.uid]; return `<div class="ish-ext-arch"><div><span class="nwt-text-font-medium">${esc(q.texto)}${req}</span><small class="nwt-smalltext-font-regular ish-cert-sub">${esc((q.tipos || []).map((t) => t.toUpperCase()).join(', '))} · máx. ${q.mb || 5} MB</small></div>${a ? badge({ ok: ['Cargado', 'positive'] }, 'ok') : badge({ x: ['Por cargar', 'neutral'] }, 'x')}<label class="nwt-button ish-ext-subir" nwt-variant="mute" nwt-size="small"><span class="nwt-button__content">${a ? esc(a) : 'Subir archivo'}</span><input type="file" hidden data-file="${q.uid}" data-key="f-${q.uid}"></label></div>${er}`; }
    const tipo = q.formato === 'numero' ? 'number' : q.formato === 'fecha' ? 'date' : 'text';
    return `<div class="nwt-text-field"><div class="nwt-input-box"><div class="nwt-input-box__content"><label class="nwt-input-box__label">${esc(q.texto)}${req}</label><div class="nwt-input-box__control"><input class="nwt-text-field__input" type="${tipo}" value="${esc(v)}" data-q="${q.uid}" data-key="q-${q.uid}" autocomplete="off"></div></div></div></div>${sub}${er}`;
  };
  const errores = (f, resp, arch) => { const e = {}; preguntasDe(f).forEach((q) => { if (!q.req) return; if (q.tipo === 'archivo' ? !arch[q.uid] : !String(resp[q.uid] || '').trim()) e[q.uid] = q.tipo === 'archivo' ? 'Sube el documento.' : 'Este campo es obligatorio.'; }); return e; };
  // Con varios tipos, el tipo se elige en un desplegable dentro del mismo formulario: al elegir uno aparece su formulario y se puede cambiar de tipo.
  const selTipo = () => `<div class="nwt-dropdown ish-sel ish-sel--full"><div class="nwt-input-box"><div class="nwt-input-box__content"><label class="nwt-input-box__label" for="ext-tipo">Tipo de persona<span class="nwt-input-box__required">*</span></label><div class="nwt-input-box__control"><div class="nwt-dropdown__content"><select id="ext-tipo" class="ish-sel__in" data-tipo-sel data-key="ext-tipo"><option value=""${M.f ? '' : ' selected'} disabled>Selecciona el tipo</option>${cupos().tipos.map((x) => `<option value="${esc(x.code)}"${x.lleno ? ' disabled' : ''}${M.f && M.tipo === x.code ? ' selected' : ''}>${esc(x.nombre)}</option>`).join('')}</select><div class="nwt-dropdown__chevron" aria-hidden="true"><div class="nwt-icon"><i class="naotech-icon-chevron-down"></i></div></div></div></div></div></div></div>`;
  const modalNuevo = () => { const f = M.f; return modalBase(`<div class="ish-ext-form">${M.multi ? selTipo() + (f ? `<p class="nwt-smalltext-font-regular ish-cert-sub">Formulario: ${esc(f.nombre)}</p>` : '<p class="nwt-smalltext-font-regular ish-cert-sub">Cada tipo tiene su propio formulario. Elige el tipo para empezar.</p>') : `<p class="nwt-smalltext-font-regular ish-cert-sub">Formulario: ${f ? esc(f.nombre) : ''}</p>`}${f ? `<div class="ish-ext-campos">${preguntasDe(f).filter((q) => q.tipo !== 'archivo').map(campoQ).join('')}</div>${archivos(preguntasDe(f)).length ? '<h4 class="ish-ext-sec">Documentos</h4>' + archivos(preguntasDe(f)).map(campoQ).join('') : ''}` : ''}</div>`, btn('quiet', 'data-cerrar', 'Cancelar', 'large') + btn('loud', 'data-crear data-key="crear"' + (!f || Object.keys(errores(f, M.resp, M.arch)).length ? ' disabled' : ''), 'Registrar', 'large'), 'Registrar acreditado', true); };
  const empezar = (tp) => { const f = formDe(tp.form) || formulario(); if (!f) return aviso('El gestor aún no te asignó un formulario.'); M = { modo: 'nuevo', f, tipo: tp.code, tipoNombre: tp.nombre, multi: cupos().tipos.length > 1, resp: {}, arch: {}, ver: false, err: {} }; montar(modalNuevo()); };
  const cambiarTipo = (code) => { const tp = cupos().tipos.find((x) => x.code === code), f = tp && (formDe(tp.form) || formulario()); if (!tp || !f) return; M.f = f; M.tipo = tp.code; M.tipoNombre = tp.nombre; M.resp = {}; M.arch = {}; M.ver = false; M.err = {}; montar(modalNuevo(), 'ext-tipo'); };
  const abrirNuevo = (btnEl) => { const cs = cupos(); if (cs.lleno) return aviso('Ya llenaste tus cupos de registro.'); if (!formulario()) return aviso('El gestor aún no te asignó un formulario.'); opener = btnEl; if (cs.tipos.length > 1) { M = { modo: 'nuevo', f: null, tipo: '', tipoNombre: '', multi: true, resp: {}, arch: {}, ver: false, err: {} }; return montar(modalNuevo()); } empezar(cs.tipos[0]); };
  const crear = () => {
    const m = M; if (!m.f || Object.keys(errores(m.f, m.resp, m.arch)).length) return; m.err = errores(m.f, m.resp, m.arch); if (Object.keys(m.err).length) { m.ver = true; montar(modalNuevo()); const p = modalEl.querySelector('[data-err]'); const c = p && p.previousElementSibling && p.previousElementSibling.querySelector('input,select'); if (c) c.focus(); return; }
    const d = lee(), r = crearRegistro(d, m.f, 'Manual', m.resp, m.arch); r.usuario = dueno(); r.tipo = m.tipo; guarda(d); if (window.ACRED_AVISOS) { const tp = cupos().tipos.find((x) => x.code === m.tipo); if (tp && tp.lleno && m.multi && !cupos().lleno) window.ACRED_AVISOS.agrega('Completaste el cupo de ' + tp.nombre, 'Ya no puedes registrar más de ese tipo; los demás siguen disponibles.'); window.ACRED_AVISOS.agrega('Registraste a ' + r.nombre, 'Quedó «Por revisar»: revisa sus documentos y mándalo a acreditar.'); if (cupos().lleno) window.ACRED_AVISOS.agrega('Completaste tus cupos', 'Ya no puedes registrar a más personas ni recibir registros por enlace.'); } cerrar(); S.tab = tabDe(estadoDe(r)); S.fe = ''; S.sel = {}; dibuja();
    exito('Registro creado', `${esc(r.nombre)} quedó registrada${r.docs.length ? ' y sus documentos están <b>por revisar</b>' : ''}.`);
  };
  // Mismo diseño que los enlaces del perfil: una fila por formulario, con «Copiar» dentro del campo.
  const filaEnl = (x, i) => { const { ok, txt } = estEnl(x), nom = x.fo ? x.fo.nombre : x.tp.nombre;
    return `<div class="ish-enl"><div class="ish-enl__cab"><b>${esc(nom)}</b><span class="ish-tipo-pill">${esc(x.tp.nombre)}</span><span class="ish-enl__est${ok ? '' : ' off'}">${esc(txt)}</span></div>` +
      `<div class="ish-ext-url ish-enl__campo${ok ? '' : ' off'}"><span class="ish-enl__ic" aria-hidden="true">${SVG_LINK}</span><input type="text" readonly value="${ok ? esc(urlEnlace(x.e)) : esc(motivoEnl(x))}" ${ok ? `data-url data-key="url-${i}" ` : 'disabled '}aria-label="Enlace de ${esc(nom)}">` +
      `<button type="button" class="nwt-button" nwt-variant="quiet" nwt-size="small" aria-label="Copiar enlace de ${esc(nom)}" data-copiar data-key="copiar-${i}"${ok ? '' : ' disabled'}><span class="nwt-button__content"><span class="nwt-icon">${SVG_COPY}</span><span data-lbl>Copiar</span></span></button></div>${vigEnl(x)}</div>`; };
  const abrirEnlace = (btnEl) => {
    opener = btnEl; const ls = enlacesDe(dueno()); if (!ls.some((x) => x.fo)) return aviso('El gestor aún no te asignó un formulario.');
    const vivos = ls.filter((x) => estEnl(x).ok);
    montar(modalBase(`<div class="ish-ext-enlace"><p class="ish-enl__desc">Estos son los enlaces de tus formularios. Cópialos y compártelos para empezar a recibir registros.</p>${ls.map(filaEnl).join('')}<p class="nwt-smalltext-font-regular ish-ext-copiado" role="status" aria-live="polite"></p></div>`,
      btn('loud', 'data-cerrar data-key="cerrarenl"', 'Listo', 'large'), ls.length > 1 ? 'Enlaces de registro' : 'Enlace de registro', true), vivos.length ? 'copiar-' + ls.indexOf(vivos[0]) : 'cerrarenl');
  };
  const mandar = (ids) => {
    const f = ids.map(por).filter(Boolean); if (!f.length) return;
    opener = document.activeElement; M = { modo: 'mandar', ids };
    montar(modalBase(`<div class="ish-conf-w"><p class="ish-conf">Vas a mandar a acreditar ${f.length === 1 ? `a <b>${esc(f[0].nombre)}</b>${conTipo() ? ` como <b>${esc(nombreTipoReg(f[0]))}</b>` : ''}` : `a <b>${f.length} personas</b>${conTipo() ? ` (${[...new Set(f.map(nombreTipoReg))].map((n) => `${f.filter((x) => nombreTipoReg(x) === n).length} ${esc(n)}`).join(', ')})` : ''}`}.</p><p class="ish-conf ish-conf--sub">El equipo ya podrá generar su lote e imprimir su acreditación.</p></div>`, btn('quiet', 'data-cerrar', 'Cancelar', 'large') + btn('loud', 'data-confirma-mandar', 'Sí, mandar', 'large'), 'Mandar a acreditar'));
  };
  // Al mandar a acreditar, la persona entra a «Gestión de acreditables» con el tipo que registra su operador (y la categoría de ese tipo);
  // si venía del enlace, su vía es «Formulario»; si la registró el operador, «Operador externo».
  const tipoDe = (nombreOp, code) => {
    try {
      const rl0 = (window.__ACRED_ESTADO__ && window.__ACRED_ESTADO__.roles) || [], r0 = code && rl0.find((x) => x.code === code);
      if (r0) { const nom0 = String(r0.role_name || '').replace(/\s*\([^)]*\)\s*$/, '') || 'Voluntario'; return [nom0, r0.acred_categoria || (/prensa/i.test(nom0) ? 'COJNJ' : 'MINDEP')]; }
      const us = (JSON.parse(localStorage.getItem('naowee.acreditaciones.usuarios.v4') || 'null') || {}).usuarios || [], u = us.find((x) => x.nombre === nombreOp), codes = u && u.eventos ? Object.values(u.eventos).flat() : [];
      if (!u || u.formulario === 'f1' || !u.formulario) return ['Voluntario', 'MINDEP']; // el formulario de voluntarios registra voluntarios
      const roles = (window.__ACRED_ESTADO__ && window.__ACRED_ESTADO__.roles) || [], rol = roles.find((x) => x.code === codes[0]);
      if (rol) { const nom = String(rol.role_name || '').replace(/\s*\([^)]*\)\s*$/, '') || 'Voluntario'; return [nom, rol.acred_categoria || (/prensa/i.test(nom) ? 'COJNJ' : 'MINDEP')]; }
    } catch (e) {}
    return ['Voluntario', 'MINDEP'];
  };
  const aEntrega = (d, r) => { r.enviado = true; r.traza.push({ cuando: ahora(), quien: quien(), txt: 'Mandó a acreditar' }); const [tipo, cat] = tipoDe(r.usuario || 'Isa Pabon', r.tipo); return { id: 'px' + r.id + Date.now(), nombre: r.nombre, doc: r.doc, tipoDoc: r.tipoDoc, tipo, catAcred: cat, via: r.via === 'Enlace' ? 'Formulario' : 'Operador externo', registro: { por: quien(), cuando: ahora() } }; };
  const confirmaMandar = (b) => {
    if (b.disabled) return; b.disabled = true; b.innerHTML = '<span class="ish-spin" aria-hidden="true"></span>Enviando…';
    setTimeout(() => { const ids = M.ids, d = lee(), lis = []; ids.forEach((id) => { const r = d.registros.find((x) => x.id === id); if (!r) return; lis.push(aEntrega(d, r)); });
      guarda(d); if (window.ACRED_ENTREGA) window.ACRED_ENTREGA.agregar(lis); cerrar(); S.sel = {}; S.det = ''; S.tab = 'APROBADOS'; S.fe = 'ENVIADO'; dibuja(); exito('Enviado a acreditar', `${lis.length === 1 ? 'La persona pasó' : `${lis.length} personas pasaron`} a «Gestión de acreditables». El equipo de acreditaciones generará su carnet.`); }, 1000);
  };
  const eliminar = (id) => {
    const r = por(id); if (!r || !puedeBorrar(r)) return;
    if (estadoDe(r) === 'ENVIADO') return aviso('Ya la mandaste a acreditar: habla con el coordinador.');
    opener = document.activeElement; M = { modo: 'eliminar', id }; const c = cupos();
    montar(modalBase(`<div class="ish-conf-w"><p class="ish-conf">Vas a eliminar el registro de <b>${esc(r.nombre)}</b>.</p><p class="ish-conf ish-conf--sub">${c.max ? 'Se libera 1 cupo y podrás registrar a otra persona. ' : ''}Esta acción no se puede deshacer.</p></div>`, btn('quiet', 'data-cerrar', 'Cancelar', 'large') + btn('loud', 'data-confirma-eliminar', 'Sí, eliminar', 'large'), 'Eliminar registro'));
  };
  const confirmaEliminar = (b) => {
    if (b.disabled) return; b.disabled = true; b.innerHTML = '<span class="ish-spin" aria-hidden="true"></span>Eliminando…';
    setTimeout(() => {
      const d = lee(), r = d.registros.find((x) => x.id === M.id); let msg = 'No se pudo eliminar el registro.';
      if (r && estadoDe(r) === 'ENVIADO') msg = 'Ya la mandaste a acreditar: habla con el coordinador.';
      else if (r) { d.registros = d.registros.filter((x) => x.id !== r.id); guarda(d); msg = `Registro de ${r.nombre} eliminado`; if (window.ACRED_AVISOS) window.ACRED_AVISOS.agrega('Eliminaste un registro', `${r.nombre} ya no está en tus registros y su cupo quedó libre.`); }
      cerrar(); S.det = ''; S.sel = {}; S.dr = {}; dibuja(); const c = cupos(); aviso(msg + (c.max && r ? ` · Cupos: ${c.n} de ${c.max}` : ''));
    }, 700);
  };
  const enviarRev = () => {
    const r = por(S.det); if (!r) return; const rech = r.docs.filter((d) => S.dr[d.uid] && S.dr[d.uid].e === 'RECHAZADO'), mal = rech.filter((d) => !String(S.dr[d.uid].nota || '').trim());
    if (mal.length) { mal.forEach((d) => { S.dr[d.uid].err = true; }); S.dsel = String(mal[0].uid); S.dtab = 'doc'; dibujarD(); return; }
    const apr = r.docs.filter((d) => S.dr[d.uid] && S.dr[d.uid].e === 'APROBADO'), todo = !rech.length && r.docs.every((d) => docEst(r, d) === 'APROBADO');
    opener = document.activeElement; M = { modo: 'rev', acreditar: todo };
    if (todo) return montar(modalBase(`<div class="ish-conf-w"><p class="ish-conf">Todos los documentos de <b>${esc(r.nombre)}</b> están aprobados.</p><p class="ish-conf ish-conf--sub">El equipo ya podrá generar su lote e imprimir su acreditación.</p></div>`, btn('quiet', 'data-cerrar', 'Cancelar', 'large') + btn('loud', 'data-confirma-rev', 'Sí, enviar a acreditar', 'large'), 'Enviar a acreditar'));
    montar(modalBase(`<div class="ish-conf-w"><p class="ish-conf">Vas a enviar la revisión de <b>${esc(r.nombre)}</b>${conTipo() ? ` como <b>${esc(nombreTipoReg(r))}</b>` : ''}.</p><ul class="ish-resumen"><li><b>Aprobados:</b> ${apr.length}</li><li><b>Rechazados:</b> ${rech.length}</li></ul>${rech.length ? alerta('caution', 'A quien se rechaza se le avisa el motivo y debe volver a cargar el documento.') : ''}</div>`, btn('quiet', 'data-cerrar', 'Cancelar', 'large') + btn('loud', 'data-confirma-rev', 'Enviar revisión', 'large'), 'Enviar revisión'));
  };
  const confirmaRev = (b) => {
    if (b.disabled) return; b.disabled = true; b.innerHTML = '<span class="ish-spin" aria-hidden="true"></span>Enviando…';
    setTimeout(() => { const d = lee(), r = d.registros.find((x) => x.id === S.det); if (r) { r.docs.forEach((x) => { const dr = S.dr[x.uid]; if (!dr) return; x.estado = dr.e; x.nota = dr.e === 'RECHAZADO' ? dr.nota.trim() : ''; r.traza.push({ cuando: ahora(), quien: quien(), txt: dr.e === 'APROBADO' ? `Aprobó «${x.nombre}»` : `Rechazó «${x.nombre}»: ${x.nota}` }); }); guarda(d); }
      const ac = M && M.acreditar, lis = [];
      if (ac && r) { const d2 = lee(), r2 = d2.registros.find((x) => x.id === r.id); if (r2 && !r2.enviado && r2.docs.every((x) => x.estado === 'APROBADO')) { lis.push(aEntrega(d2, r2)); guarda(d2); if (window.ACRED_ENTREGA) window.ACRED_ENTREGA.agregar(lis); } }
      S.dr = {}; S.dsl = {}; S.nt = {}; cerrar(); S.det = ''; S.sel = {}; S.q = '';
      if (lis.length) { S.tab = 'APROBADOS'; S.fe = 'ENVIADO'; dibuja(); exito('Enviado a acreditar', 'La persona pasó a «Gestión de acreditables». El equipo de acreditaciones generará su carnet.'); }
      else { S.tab = 'RECHAZADO'; S.fe = ''; dibuja(); exito('Revisión enviada', 'El registro pasó a «Rechazados». Se le avisó el motivo para que vuelva a cargar el documento.'); }
      }, 900);
  };

  // ── Eventos ────────────────────────────────────────────────────────────────
  const activo = () => cont && cont.dataset.id === 'registros';
  const clic = (e) => {
    const q = (s) => e.target.closest(s); let b;
    if (modalEl && modalEl.contains(e.target)) {
      if (q('[data-cerrar]')) return cerrar();
      if (q('[data-crear]')) return crear();
      if ((b = q('[data-confirma-mandar]'))) return confirmaMandar(b);
      if ((b = q('[data-confirma-eliminar]'))) return confirmaEliminar(b);
      if ((b = q('[data-confirma-rev]'))) return confirmaRev(b);
      if ((b = q('[data-copiar]'))) { const u = b.closest('.ish-ext-url').querySelector('[data-url]'); u.select(); try { navigator.clipboard.writeText(u.value); } catch (x) {} b.querySelector('.nwt-icon').innerHTML = CHK; const lb = b.querySelector('[data-lbl]'); if (lb) lb.textContent = 'Copiado'; b.title = '¡Enlace copiado!'; const nt = modalEl.querySelector('.ish-ext-copiado'); if (nt) nt.textContent = '¡Enlace copiado!'; return; }
      return;
    }
    if (!activo() || !cont.contains(e.target)) return;
    if (q('[data-al-perfil]')) { e.preventDefault(); if (window.ACRED_PERFIL) window.ACRED_PERFIL.abrir(usuarioId(), 'gestion'); return; }
    if (q('[data-limpiar]')) { S.q = ''; S.fe = ''; S.pag = 1; return dibujarL(); }
    if ((b = q('[data-eliminar]'))) return eliminar(b.dataset.eliminar);
    if ((b = q('[data-nuevo]'))) return abrirNuevo(b);
    if ((b = q('[data-enlace]'))) return abrirEnlace(b);
    if ((b = q('[data-tab]'))) { S.tab = b.dataset.tab; S.fe = ''; S.pag = 1; S.sel = {}; return dibujarL(); }
    if ((b = q('[data-abrir]'))) { S.det = b.dataset.abrir; S.dsel = ''; S.dtab = 'doc'; S.dr = {}; S.dsl = {}; S.nt = {}; S.pv = true; S.zoom = 100; return dibujarD(); }
    if (q('[data-volver]')) { e.preventDefault(); if (ajeno() && window.ACRED_PERFIL) { S.det = ''; S.dr = {}; return window.ACRED_PERFIL.abrir(usuarioId(), 'gestion'); } S.det = ''; S.dr = {}; return dibujarL(); }
    if ((b = q('[data-marca-todos]'))) { const fl = lista().filter((r) => estadoDe(r) === 'LISTO' && (!S.fe || S.fe === 'LISTO') && encaja(r)); fl.forEach((r) => { S.sel[r.id] = b.checked; }); return dibujarL(); }
    if ((b = q('[data-marca]'))) { S.sel[b.dataset.marca] = b.checked; return dibujarL(); }
    if (q('[data-mandar-sel]')) return mandar(Object.keys(S.sel).filter((id) => S.sel[id]));
    if ((b = q('[data-mandar]'))) return mandar([b.dataset.mandar]);
    if ((b = q('[data-recarga]'))) { const d = lee(), r = d.registros.find((x) => x.id === b.dataset.recarga); if (r) { r.docs.forEach((x) => { if (x.estado === 'RECHAZADO') { x.estado = 'PENDIENTE'; x.nota = ''; } }); r.traza.push({ cuando: ahora(), quien: r.nombre, txt: 'Volvió a cargar los documentos rechazados' }); guarda(d); } aviso('La persona volvió a cargar; queda por revisar.'); return dibujarD(); }
    if ((b = q('[data-dtab]'))) { S.dtab = b.dataset.dtab; return dibujarD(); }
    if ((b = q('[data-zoom]'))) { S.zoom = Math.max(50, Math.min(200, S.zoom + 25 * Number(b.dataset.zoom))); return dibujarD(); }
    if ((b = q('[data-bajar]'))) { aviso('Descarga de ejemplo: en la versión real baja el archivo cargado.'); return; }
    if ((b = q('[data-aprobar]'))) { S.dr[b.dataset.aprobar] = { e: 'APROBADO', nota: '' }; S.dsel = b.dataset.aprobar; return dibujarD(); }
    if ((b = q('[data-rechazar]'))) { const id = b.dataset.rechazar, antes = S.dr[id]; S.dr[id] = { e: 'RECHAZADO', nota: (antes && antes.nota) || S.nt[id] || '', err: false }; S.dsel = id; S.dtab = 'doc'; return dibujarD('nota'); }
    if ((b = q('[data-dmarca-todos]'))) { const r = por(S.det); r.docs.forEach((d) => { if (d.estado === 'PENDIENTE') S.dsl[d.uid] = b.checked; }); return pintaSel(); }
    if ((b = q('[data-dmarca]'))) { S.dsl[b.dataset.dmarca] = b.checked; return pintaSel(); }
    if (q('[data-rechazar-sel]')) { const r = por(S.det); let primero = ''; r.docs.forEach((d) => { if (S.dsl[d.uid] && d.estado === 'PENDIENTE') { const antes = S.dr[d.uid]; S.dr[d.uid] = { e: 'RECHAZADO', nota: (antes && antes.nota) || S.nt[d.uid] || '', err: false }; if (!primero) primero = d.uid; } }); S.dsl = {}; if (primero) { S.dsel = primero; S.dtab = 'doc'; } return dibujarD(primero ? 'nota' : ''); }
    if (q('[data-aprobar-sel]')) { const r = por(S.det); r.docs.forEach((d) => { if (S.dsl[d.uid] && d.estado === 'PENDIENTE') S.dr[d.uid] = { e: 'APROBADO', nota: '' }; }); S.dsl = {}; return dibujarD(); }
    if (q('[data-pv]')) { S.pv = !S.pv; return dibujarD(); }
    if (q('[data-enviar-rev]')) return enviarRev();
    if ((b = q('[data-doc]'))) { S.dsel = b.dataset.doc; return dibujarD(); }
  };
  document.addEventListener('click', clic);
  // Atajo de demo: doble clic en «Registrar» rellena el formulario con una persona de ejemplo (nombres y documentos plausibles, distintos cada vez).
  const NOM = ['Camila', 'Santiago', 'Valentina', 'Mateo', 'Daniela', 'Sebastián', 'Laura', 'Andrés', 'Juliana', 'Felipe', 'Natalia', 'Julián'], NOM2 = ['Andrea', 'David', 'Sofía', 'Alejandro', 'Paula', 'Esteban', 'Carolina', 'Nicolás'], APE = ['Gómez', 'Rodríguez', 'Martínez', 'López', 'Hernández', 'Ramírez', 'Torres', 'Vargas', 'Castaño', 'Ospina', 'Restrepo', 'Cardona', 'Giraldo', 'Zapata'];
  const pick = (l) => l[Math.floor(Math.random() * l.length)];
  const rellenar = () => {
    if (!M || M.modo !== 'nuevo' || !M.f) return; const ps = preguntasDe(M.f), resp = {}, arch = {};
    const n1 = pick(NOM), n2 = Math.random() < 0.5 ? pick(NOM2) : '', a1 = pick(APE), a2 = pick(APE), doc = String(1000000000 + Math.floor(Math.random() * 99999999));
    const dq = ps.find((q) => q.geo === 'depto'), dep = dq && dq.opciones.includes('Antioquia') ? 'Antioquia' : dq && dq.opciones[0];
    ps.forEach((q) => { const t = sinTildes(q.texto || '').toLowerCase();
      if (q.tipo === 'archivo') { arch[q.uid] = `${sinTildes(q.texto).replace(/\W+/g, '-')}.${(q.tipos || [])[0] || 'pdf'}`; return; }
      if (q.geo === 'pais') resp[q.uid] = 'Colombia';
      else if (q.geo === 'depmun') resp[q.uid] = pick(DM_EJ);
      else if (q.geo === 'depto') resp[q.uid] = dep;
      else if (q.geo === 'ciudad') { const o = (dep && (window.ACRED_COL || {})[dep]) || []; resp[q.uid] = o.includes('Medellín') ? 'Medellín' : o[0] || ''; }
      else if (q.tipo === 'selector') resp[q.uid] = /tipo de documento/.test(t) ? 'CC' : (q.opciones || [])[0] || '';
      else if (/segundo nombre/.test(t)) resp[q.uid] = n2; else if (/segundo apellido/.test(t)) resp[q.uid] = a2; else if (/apellido/.test(t)) resp[q.uid] = a1; else if (/nombre/.test(t)) resp[q.uid] = n1;
      else if (/documento|identificaci|cedula/.test(t)) resp[q.uid] = doc;
      else if (q.formato === 'fecha') resp[q.uid] = `${1990 + Math.floor(Math.random() * 15)}-0${1 + Math.floor(Math.random() * 9)}-1${Math.floor(Math.random() * 9)}`;
      else if (q.formato === 'numero') resp[q.uid] = String(300 + Math.floor(Math.random() * 40));
      else if (/correo|email/.test(t)) resp[q.uid] = `${sinTildes(n1).toLowerCase()}.${sinTildes(a1).toLowerCase()}@correo.co`;
      else if (/celular|tel/.test(t)) resp[q.uid] = '3' + String(100000000 + Math.floor(Math.random() * 99999999));
      else if (q.req) resp[q.uid] = 'Ejemplo';
    });
    M.resp = resp; M.arch = arch; M.err = {}; M.ver = false; montar(modalNuevo());
  };
  // Un botón desactivado no emite dblclick: se detecta por posición sobre «Registrar».
  document.addEventListener('dblclick', (e) => { if (!modalEl || !M || M.modo !== 'nuevo') return; const b = modalEl.querySelector('[data-crear]'); if (!b) return; const r = b.getBoundingClientRect(); if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) { e.preventDefault(); rellenar(); } });
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (modalEl && modalEl.contains(t) && t.matches('[data-q]')) { M.resp[t.dataset.q] = t.value; if (M.modo === 'nuevo') { const bc = modalEl.querySelector('[data-crear]'); if (bc) bc.disabled = Object.keys(errores(M.f, M.resp, M.arch)).length > 0; } return; }
    if (!activo() || !cont.contains(t)) return;
    if (t.matches('[data-bq]')) { S.q = t.value; S.pag = 1; const p = t.selectionStart; dibujarL(); const n = cont.querySelector('[data-bq]'); if (n) { n.focus(); n.setSelectionRange(p, p); } }
    else if (t.matches('[data-nota]')) { S.nt[t.dataset.nota] = t.value; const dr = S.dr[t.dataset.nota]; if (dr && dr.e === 'RECHAZADO') { dr.nota = t.value; dr.err = false; const w = t.closest('.ish-ext-nota'); if (w) w.classList.remove('bad'); } }
  });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (modalEl && modalEl.contains(t) && t.matches('select[data-tipo-sel]')) { cambiarTipo(t.value); return; }
    if (modalEl && modalEl.contains(t)) { if (t.matches('select[data-dm]')) { const [u, k] = t.dataset.dm.split('|'); if (k === 'd') { M.resp['d' + u] = t.value; delete M.resp[u]; } else { const dp = M.resp['d' + u] || dmSplit(M.resp[u])[0]; M.resp[u] = dp + ' · ' + t.value; delete M.resp['d' + u]; } montar(modalNuevo(), t.dataset.key); return; } if (t.matches('select[data-q]')) { M.resp[t.dataset.q] = t.value; const dq = preguntasDe(M.f).find((x) => x.geo === 'depto'); if (dq && String(dq.uid) === t.dataset.q) { const cq = preguntasDe(M.f).find((x) => x.geo === 'ciudad'); if (cq) delete M.resp[cq.uid]; montar(modalNuevo(), t.dataset.key); } } if (t.matches('[data-file]')) { const f = t.files && t.files[0]; if (f) { M.arch[t.dataset.file] = f.name; const k = t.dataset.key; montar(modalNuevo(), k); } } return; }
    if (activo() && cont.contains(t) && t.matches('[data-fe]')) { S.fe = t.value; S.pag = 1; S.sel = {}; return dibujarL(); }
  });
  document.addEventListener('keydown', (e) => {
    if (modalEl && e.key === 'Escape') { e.stopPropagation(); cerrar(); }
    if (activo() && !modalEl && e.target.matches && e.target.matches('[data-doc]') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); S.dsel = e.target.dataset.doc; dibujarD(); }
  });

  window.ACRED_PANTALLAS = window.ACRED_PANTALLAS || {};
  const SKEL = '<section class="nws-access-permissions ish-perms ish-entrega ish-skel" aria-busy="true" aria-label="Cargando"><div class="ish-skel__t"></div><div class="ish-skel__s"></div><div class="nwt-card" nwt-variant="quiet" nwt-size="medium"><div class="nwt-card__body"><div class="nwt-card__content"><div class="ish-skel__b"></div>' + '<div class="ish-skel__f"></div>'.repeat(4) + '</div></div></div></section>';
  window.ACRED_PANTALLAS.registros = { render(el) { cont = el; S.aviso = ''; S.det = ''; S.dr = {}; el.innerHTML = SKEL; setTimeout(() => { if (el.dataset.id !== 'registros') return; const ab = window.__EXT_OPEN__; window.__EXT_OPEN__ = null; if (ab && por(ab)) { S.det = ab; S.dsel = ''; S.dtab = 'doc'; S.dr = {}; S.dsl = {}; S.nt = {}; S.pv = true; } dibuja(); }, 450); } };
})();
