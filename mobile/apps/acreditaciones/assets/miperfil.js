// «Mi perfil» (#miperfil): lo ven el gestor, el validador y el operador externo sobre sí mismos, SOLO si en «Usuarios» se parametrizaron
// también como acreditados («Se acredita en el evento» + su tipo). Ahí cargan su foto: la plataforma la valida sola y, si cumple, la
// persona pasa directo a «Gestión de acreditables» (vía «Mi perfil»). Mientras falte, el panel lateral muestra un puntito en «Mi perfil».
// Datos en localStorage `naowee.acreditaciones.miperfil.v1` → { fotos: { [persona]: { estado, thumb, archivo, motivo, enviado } } }.
(() => {
  const H = window.ACRED_EU; if (!H) return;
  const { esc } = H;
  const KEY = 'naowee.acreditaciones.miperfil.v1', KU = 'naowee.acreditaciones.usuarios.v4';
  const ROLES = { gestor: { n: 'Gestor de acreditaciones', bg: '#c4b5fd', fg: '#4c1d95' }, operador: { n: 'Operador de acreditaciones', bg: '#fed7aa', fg: '#9a3412' }, validador: { n: 'Validador', bg: '#bbf7d0', fg: '#166534' }, externo: { n: 'Operador externo', bg: '#bfdbfe', fg: '#1e3a8a' } };
  // Personas de ejemplo: si todavía no hay usuarios guardados (o son datos viejos sin la casilla «Se acredita»), se tratan como acreditadas.
  const DEMO = { 'Isa Pabon': { doc: '1020300002', correo: 'isa.pabon@demo.co', tipo: /coord/i }, 'Danna Arrieta': { doc: '1020300001', correo: 'danna.arrieta@demo.co', tipo: /coord/i }, 'Jorge Guzman': { doc: '1020300003', correo: 'jorge.guzman@demo.co', tipo: /coord/i }, 'Esteban Mora': { doc: '1020300004', correo: 'esteban.mora@demo.co', tipo: /voluntari/i } };
  const persona = () => (window.__ACRED_PERSONA__ && window.__ACRED_PERSONA__()) || 'Isa Pabon';
  const rolId = () => (window.__ACRED_ROL__ && window.__ACRED_ROL__()) || '';
  const lee = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch (e) { return {}; } };
  const guarda = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} };
  const usuario = (n) => { try { return ((JSON.parse(localStorage.getItem(KU) || 'null') || {}).usuarios || []).find((u) => u.nombre === (n || persona())) || null; } catch (e) { return null; } };
  const tieneP = (u) => Object.values((u && u.propios) || {}).some(Boolean);
  const est = () => window.__ACRED_ESTADO__ || {};
  const limpio = (r) => String((r && r.role_name) || '').replace(/\s*\([^)]*\)\s*$/, '');
  const evNombre = () => { try { return (JSON.parse(localStorage.getItem('naowee.acreditaciones.active-event') || 'null') || {}).name || 'Juegos Intercolegiados'; } catch (e) { return 'Juegos Intercolegiados'; } };
  const fmt = (d) => (d ? `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}` : '—');

  // ¿Esta persona también se acredita? Lo decide «Usuarios» (casilla «Se acredita en el evento» + su tipo).
  const acreditado = (n) => { const u = usuario(n); if (!u) return !!DEMO[n || persona()]; if (typeof u.seAcredita === 'boolean') return u.seAcredita; return tieneP(u) || !!DEMO[u.nombre]; };
  const aplica = () => !!ROLES[rolId()] && acreditado();
  // Si la persona ya estaba como acreditada (registro manual, operador externo…) y ya le cargaron la foto, se muestra cargada.
  const previa = (n) => {
    const E = window.ACRED_ENTREGA; if (!E) return null;
    const u = usuario(n) || {}, d = DEMO[n] || {}, doc = u.doc || d.doc || '', mail = String(u.correo || d.correo || '').toLowerCase();
    const p = E.datos().personas.find((x) => x.foto && ((doc && x.doc === doc) || (mail && String(x.correo || '').toLowerCase() === mail)));
    return p ? { estado: 'ok', thumb: p.foto, archivo: 'Foto cargada al registrarte como acreditado', enviado: true, previa: true, enviadoEn: (p.registro && p.registro.cuando) || '' } : null;
  };
  const foto = (n) => { const g = (lee().fotos || {})[n || persona()]; if (g && g.estado !== 'falta') return g; return previa(n || persona()) || g || { estado: 'falta' }; };
  const pendiente = () => aplica() && !(foto().estado === 'ok' && foto().enviado);
  const tipoPropio = (n) => {
    const u = usuario(n), code = u && Object.values(u.propios || {}).find(Boolean), R = est().roles || [];
    let r = code && R.find((x) => x.code === code);
    if (!r) { const re = (DEMO[n || persona()] || {}).tipo || /coord|voluntari/i; r = R.find((x) => re.test(x.role_name)) || R.find((x) => x.is_active !== false && !/deportista|atleta|delegad/i.test(x.role_name)) || R.find((x) => x.is_active !== false) || null; }
    return { nombre: r ? limpio(r) : 'Coordinador de acreditaciones', cat: (r && r.acred_categoria) || 'MINDEP' };
  };
  const avisa = () => window.dispatchEvent(new Event('acred-miperfil'));

  // Foto válida → la persona entra sola a «Gestión de acreditables» (sin pasar por una revisión manual).
  const enviar = (n, f) => {
    const u = usuario(n) || {}, d = DEMO[n] || {}, t = tipoPropio(n), doc = u.doc || d.doc || '', E = window.ACRED_ENTREGA; if (!E) return;
    if (!(doc && E.datos().personas.some((p) => p.doc === doc))) E.agregar([{ id: 'pm' + Date.now(), nombre: u.nombre || n, doc, tipoDoc: u.tipoDoc || 'CC', tipo: t.nombre, catAcred: t.cat, via: 'Mi perfil', foto: f.thumb, registro: { por: 'Sistema', cuando: H.ahora() } }]);
    f.enviado = true; f.enviadoEn = H.ahora();
  };
  document.addEventListener('change', (e) => {
    const t = e.target; if (!t.matches || !t.matches('[data-mp-foto]') || !t.files || !t.files[0]) return;
    const a = t.files[0], yo = persona(), d = lee(); d.fotos = d.fotos || {}; d.fotos[yo] = { estado: 'validando', archivo: a.name }; guarda(d); avisa();
    window.ACRED_FOTO.validar(a).then((r) => {
      const d2 = lee(); d2.fotos = d2.fotos || {}; const f = r.ok ? { estado: 'ok', thumb: r.thumb, archivo: a.name } : { estado: 'no', motivo: r.motivo, archivo: a.name };
      if (r.ok) enviar(yo, f); d2.fotos[yo] = f; guarda(d2);
      if (window.ACRED_AVISOS && rolId() === 'externo') window.ACRED_AVISOS.agrega(r.ok ? 'Tu foto fue aprobada' : 'Tu foto fue rechazada', r.ok ? 'Pasaste a «Gestión de acreditables»: el equipo generará tu carnet.' : r.motivo + ' Sube otra foto.');
      avisa();
    });
  });

  // Bloque de la foto (se usa en «Mi perfil» y también en el perfil del validador).
  // `n` = de quién es la foto; `lectura` = solo se ve el estado (el gestor mirando a otra persona en «Usuarios»).
  const bloque = (n, lectura) => {
    const f = foto(n), enviada = f.estado === 'ok' && f.enviado;
    return `<div class="ish-pf-bloque"><div class="ish-pf-bloque__h"><h3>${lectura ? 'Foto' : 'Mi foto'}</h3></div><p class="nwt-smalltext-font-regular ish-cert-sub ish-mp-sub">${lectura ? 'Cada persona carga su propia foto desde su cuenta. Aquí ves cómo va.' : 'Sube tu foto para acreditarte en el evento. Pasas directo a «Gestión de acreditables».'}</p>` +
      window.ACRED_FOTO.campo(f, 'data-mp-foto data-key="mp-foto"', { bloqueado: enviada || !!lectura }) +
      (enviada ? `<div class="ish-mp-ok">${H.alerta('positive', f.previa ? 'Tu foto ya estaba cargada desde que te registraron como acreditado. Si necesitas cambiarla, habla con el coordinador.' : `Tu foto fue aprobada y enviada a acreditar el ${f.enviadoEn || ''}. Si necesitas cambiarla, habla con el coordinador.`)}</div>` : '') + `</div>`;
  };
  const card = () => `<div class="nwt-card ish-mp-card" nwt-variant="quiet" nwt-size="medium"><div class="nwt-card__body"><div class="nwt-card__content">${bloque()}</div></div></div>`;

  window.ACRED_MIPERFIL = { aplica, pendiente, foto, bloque, card, acreditado, yo: persona };

  // ── Pantalla ───────────────────────────────────────────────────────────────
  const ESTADO_BADGE = (t, th2) => `<span class="nwt-badge nwt-badge--vignette" role="status" nwt-theme="${th2}" nwt-size="medium" nwt-variant="quiet"><div class="nwt-badge__content"><div class="nwt-badge__label">${esc(t)}</div></div></span>`;
  const SV = (d, w) => `<svg viewBox="0 0 24 24" width="${w || 22}" height="${w || 22}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const PERFIL = '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', CAMARA = '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>';
  const S = { sec: 'perfil' };
  let cont = null;
  const dibujar = () => {
    if (!cont) return;
    const yo = persona(), R = ROLES[rolId()] || ROLES.externo, d = DEMO[yo] || {}, u = usuario() || {};
    const nombre = u.nombre || yo, correo = u.correo || d.correo || '—', t = tipoPropio(), falta = pendiente();
    const c = (tt, v) => `<div class="ish-pf-c"><span class="ish-pf-c__t">${esc(tt)}</span><span class="ish-pf-c__v">${v}</span></div>`;
    const registra = Object.values(u.eventos || {}).flat().map((cd) => limpio((est().roles || []).find((x) => x.code === cd) || { role_name: cd }));
    const perfil = `<div class="ish-pf-bloque"><div class="ish-pf-bloque__h"><h3>Mis datos</h3></div><div class="ish-pf-grid">${c('Nombre', esc(nombre))}${c('Documento', (u.doc || d.doc) ? esc((u.tipoDoc || 'CC') + ' ' + (u.doc || d.doc)) : '—')}${c('Correo', esc(correo))}${c('Rol', esc(R.n))}${c('Mi tipo de acreditado', esc(t.nombre))}${c('Inicio del acceso', fmt(u.desde || '2026-11-01'))}${c('Cierre del acceso', (u.hasta || '2026-12-31') ? fmt(u.hasta || '2026-12-31') : 'Sin vencimiento')}${c('Evento', esc(evNombre()))}` +
      (rolId() === 'validador' ? c('Servicios que valida', esc(((window.ACRED_VAL_SERVICIOS && window.ACRED_VAL_SERVICIOS()) || []).join(', ') || '—')) : '') + (rolId() === 'externo' ? `${c('Puedo registrar', esc(registra.length ? registra.join(', ') : '—'))}${c('Cupos de registro', u.cupos ? esc(String(u.cupos)) : 'Sin límite')}` : '') + `</div></div>`;
    cont.innerHTML = `<section class="nws-access-permissions ish-perms ish-entrega ish-pf ish-mp">` +
      `<div class="ish-pf-top"><div class="ish-pf-head"><span class="ish-pf-av" style="background:${R.bg};color:${R.fg}" aria-hidden="true">${esc(nombre.split(/\s+/).slice(0, 2).map((x) => x[0]).join('').toUpperCase())}</span><div class="ish-pf-id"><h1>${esc(nombre)}</h1><div class="ish-pf-roles"><span class="ish-pf-rol">${esc(R.n)}</span><span class="ish-pf-rol ish-pf-rol--t">${esc(t.nombre)}</span>${ESTADO_BADGE('Activo', 'positive')}</div></div></div>` +
      `<div class="ish-pf-strip"><div><span>Evento</span><b>${esc(evNombre())}</b></div><div><span>Vigencia</span><b>${fmt(u.desde || '2026-11-01')} – ${fmt(u.hasta || '2026-12-31')}</b></div><div><span>Correo</span><b>${esc(correo)}</b></div></div></div>` +
      `<div class="ish-pf-body"><aside class="ish-pf-nav" aria-label="Secciones de mi perfil"><button type="button" class="${S.sec === 'perfil' ? 'on' : ''}" data-mp-sec="perfil" data-key="mp-perfil">${SV(PERFIL)}<span>Perfil</span></button>` +
      `${aplica() ? `<div class="ish-pf-gr">Para acreditarme</div><button type="button" class="${S.sec === 'foto' ? 'on' : ''}" data-mp-sec="foto" data-key="mp-foto-s">${SV(CAMARA)}<span>Mi foto</span>${falta ? '<em title="Falta tu foto" aria-label="Falta tu foto">1</em>' : ''}</button>` : ''}</aside>` +
      `<div class="ish-pf-main nwt-card" nwt-variant="quiet" nwt-size="medium"><div class="ish-pf-pan">${S.sec === 'foto' && aplica() ? bloque() : perfil}</div></div></div></section>`;
  };
  const onClick = (e) => { const b = e.target.closest('[data-mp-sec]'); if (!b) return; S.sec = b.dataset.mpSec; dibujar(); };
  window.addEventListener('acred-miperfil', () => { if (cont && cont.isConnected && (cont.dataset.id === 'miperfil' || cont.dataset.id === 'perfilvalidador')) dibujar(); });
  window.ACRED_PANTALLAS = window.ACRED_PANTALLAS || {};
  const pantalla = { render(el) { cont = el; if (!el.dataset.mpOk) { el.dataset.mpOk = '1'; el.addEventListener('click', onClick); } S.sec = pendiente() ? 'foto' : 'perfil'; dibujar(); } };
  window.ACRED_PANTALLAS.miperfil = pantalla; window.ACRED_PANTALLAS.perfilvalidador = pantalla; // el validador ve su perfil con el mismo formato que los demás
  avisa(); // el panel lateral se pintó antes de que existiera esto: se repinta para mostrar el puntito
})();
