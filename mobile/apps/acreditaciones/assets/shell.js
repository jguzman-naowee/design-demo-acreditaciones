// Marco de la demo: nwt-sidebar y nwt-toolbar del SDK. Es JS plano (sin compilar); navega con
// history.pushState, que el bundle ya intercepta.
(() => {
  const base = window.__BASE__ || '';
  const root = document.documentElement;
  const KEY = 'naowee-acreditaciones-sidebar-collapsed';
  const lee = () => { try { return localStorage.getItem(KEY) === 'true'; } catch (e) { return false; } };

  // Sección → ítems [etiqueta, ruta, ícono]. Solo Resumen navega: el resto se ve normal pero no tiene acción.
  const NAV = [
    { s: 'Parametrización', c: [['Permisos de acceso', '', 'padlock-open'], ['Tipos de acreditados', '', 'categories']] },
    { s: 'Entrega de acreditaciones', c: [['Resumen', '/delivery/summary', 'sales'], ['Gestión de acreditables'], ['Lista de acreditados'], ['Acreditados del evento'], ['Lotes de acreditaciones'], ['Historial de movimientos']] },
    { s: 'Validación', c: [['Validar acceso', '', 'qr-code'], ['Lista de accesos', '', 'view-list']] }
  ];

  const rel = () => location.pathname.slice(base.length) || '/';
  const on = (p) => rel() === p || rel().startsWith(p + '/');
  const go = (p) => { history.pushState({}, '', base + p); };

  const side = document.createElement('nwt-sidebar');
  side.className = 'ish-side'; side.setAttribute('data-testid', 'web-menu');
  side.persistKey = KEY;
  side.innerHTML =
    `<img class="ish-img" src="${base}/assets/logos/mindeporte.svg" alt="Ministerio del Deporte"><div class="ish-sep"></div>` +
    `<img class="ish-img" src="${base}/assets/logos/suid.png" alt="SUID">`;

  const top = document.createElement('nwt-toolbar');
  top.className = 'ish-top'; top.setAttribute('data-testid', 'web-encabezado');
  top.innerHTML =
    `<div slot="actions" class="ish-actions">` +
      `<nwt-popover trigger-on="click" position="bottom" heading="Notificaciones" description="No tienes notificaciones.">` +
        `<nwt-icon-button icon="notification" label="Notificaciones" nwt-variant="mute" nwt-theme="neutral" nwt-size="medium"></nwt-icon-button>` +
      `</nwt-popover>` +
      `<div class="ish-chip"><nwt-avatar nwt-size="tiny" nwt-variant="quiet" nwt-color="purple">DN</nwt-avatar>` +
        `<div class="ish-info"><span class="ish-name">Demo Naowee</span><span class="ish-role">Administrador</span></div></div>` +
    `</div>`;

  document.body.append(side, top);
  root.classList.add('con-shell');
  // Bajo el breakpoint del SDK (1024) el sidebar arranca compacto: el contenido se corre a su ancho.
  root.classList.toggle('shell-colapsado', lee() || innerWidth < 1024);

  const rutas = {};
  const pintar = () => {
    side.menus = NAV.flatMap((g) => g.c.map((m, i) => {
      if (m[1]) rutas[m[1]] = m[1];
      return { id: m[1] || m[0], label: m[0], icon: m[2], route: m[1] ? base + m[1] : undefined, active: !!m[1] && on(m[1]), section: i === 0 ? g.s : undefined };
    }));
  };

  side.addEventListener('nwtMenuClick', (e) => {
    const p = rutas[e.detail && e.detail.id];
    if (p && rel() !== p) go(p);
  });
  side.addEventListener('nwtCollapsedChange', (e) => root.classList.toggle('shell-colapsado', !!e.detail));

  // El bundle ya envuelve pushState y avisa con `popstate`; replaceState (redirects) se cubre acá.
  const replace = history.replaceState.bind(history);
  history.replaceState = (...a) => { replace(...a); pintar(); };
  window.addEventListener('popstate', pintar);
  pintar();
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('shell-listo')));
})();
