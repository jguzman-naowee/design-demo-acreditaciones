// Marco de la demo: nwt-sidebar y nwt-toolbar del SDK. Es JS plano (sin compilar); navega con
// history.pushState, que el bundle ya intercepta.
(() => {
  const base = window.__BASE__ || '';
  const root = document.documentElement;
  const KEY = 'naowee-acreditaciones-sidebar-collapsed';

  // Sección → ítems [etiqueta, ruta, ícono]. Todas las pantallas del módulo navegan.
  const NAV = [
    { s: 'Parametrización', c: [['Permisos de acceso', '/parametrization/access-permissions', 'padlock-open'], ['Tipos de acreditados', '/parametrization/accredited-types', 'categories']] },
    { s: 'Entrega de acreditaciones', c: [['Resumen', '/delivery/summary', 'sales'], ['Gestión de acreditables', '/delivery/enabled', 'avatar'], ['Lista de acreditados', '/delivery/accredited', 'view-list'], ['Acreditados del evento', '/delivery/event-accredited', 'calendar'], ['Lotes de acreditaciones', '/delivery/card-batches', 'package'], ['Historial de movimientos', '/delivery/history', 'history']] },
    { s: 'Validación', c: [['Validar acceso', '/validation/validate', 'qr-code'], ['Lista de accesos', '/validation/access-control', 'privacy']] }
  ];

  const rel = () => location.pathname.slice(base.length) || '/';
  const on = (p) => rel() === p || rel().startsWith(p + '/');
  const go = (p) => { history.pushState({}, '', base + p); };

  const side = document.createElement('nwt-sidebar');
  side.className = 'ish-side'; side.setAttribute('data-testid', 'web-menu');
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

  const main = document.createElement('div'); main.className = 'ish-main';
  const app = document.getElementById('root');
  document.body.append(side, main); main.append(top, app);
  root.classList.add('con-shell');
  // Bajo el breakpoint del SDK (1024) arranca compacto y no guarda el colapso; si no, el escritorio quedaría compacto.
  if (innerWidth < 1024) side.defaultCollapsed = true; else side.persistKey = KEY;

  const rutas = {};
  const pintar = () => {
    side.menus = NAV.flatMap((g) => g.c.map((m, i) => {
      if (m[1]) rutas[m[1]] = m[1];
      return { id: m[1] || m[0], label: m[0], icon: m[2], route: m[1] ? base + m[1] : undefined, active: !!m[1] && on(m[1]), section: i === 0 ? g.s.toUpperCase() : undefined };
    }));
  };

  side.addEventListener('nwtMenuClick', (e) => {
    const p = rutas[e.detail && e.detail.id];
    if (p && rel() !== p) go(p);
  });

  // El bundle ya envuelve pushState y avisa con `popstate`; replaceState (redirects) se cubre acá.
  const replace = history.replaceState.bind(history);
  history.replaceState = (...a) => { replace(...a); pintar(); };
  window.addEventListener('popstate', pintar);
  pintar();
  // El módulo pinta sus acciones principales con nwtTheme="negative" (rojo); la marca es primary. Se excluyen las destructivas.
  const DESTRUCTIVO = /elimin|borr|anul|rechaz|quitar|revoc|cancelar/i;
  const unificar = () => document.querySelectorAll('.nwt-button[nwt-theme="negative"]').forEach((b) => { if (!DESTRUCTIVO.test(b.textContent)) b.setAttribute('nwt-theme', 'primary'); });
  new MutationObserver(unificar).observe(document.body, { childList: true, subtree: true });
  unificar();
})();
