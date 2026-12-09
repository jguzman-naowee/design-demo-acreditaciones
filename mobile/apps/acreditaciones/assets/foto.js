// Foto de la persona para su acreditación: campo compartido (Nuevo acreditado, Mi perfil de gestor / validador / operador externo).
// La plataforma la valida sola. En la demo no hay servidor: se revisa lo que el navegador puede medir (formato, peso, tamaño y encuadre)
// y, si pasa, se deja una miniatura para mostrarla. Estados: falta · validando · ok · no.
(() => {
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MB = 5, MIN = 300, TIPOS = ['image/jpeg', 'image/png'];
  const ESTADO = { falta: ['Por cargar', 'neutral'], validando: ['Validando…', 'informative'], ok: ['Foto válida', 'positive'], no: ['Rechazada', 'negative'] };
  const PERSONA = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
  const badge = (k) => { const [t, th] = ESTADO[k] || ESTADO.falta; return `<span class="nwt-badge nwt-badge--vignette" role="status" nwt-theme="${th}" nwt-size="medium" nwt-variant="quiet"><div class="nwt-badge__content"><div class="nwt-badge__label">${esc(t)}</div></div></span>`; };

  // Revisa el archivo y responde { ok, motivo, thumb }. Tarda un instante para que se note «Validando…».
  const validar = (file) => new Promise((res) => {
    if (!file) return res({ ok: false, motivo: 'No se recibió el archivo.' });
    if (!TIPOS.includes(file.type)) return res({ ok: false, motivo: 'Usa una foto en formato JPG o PNG.' });
    if (file.size > MB * 1048576) return res({ ok: false, motivo: `La foto pesa más de ${MB} MB.` });
    const url = URL.createObjectURL(file), img = new Image();
    img.onerror = () => { URL.revokeObjectURL(url); res({ ok: false, motivo: 'No se pudo leer la imagen. Prueba con otra foto.' }); };
    img.onload = () => {
      URL.revokeObjectURL(url);
      const w = img.naturalWidth, h = img.naturalHeight;
      const fin = (r) => setTimeout(() => res(r), 1300);
      if (Math.min(w, h) < MIN) return fin({ ok: false, motivo: `La foto es muy pequeña: mínimo ${MIN} × ${MIN} píxeles.` });
      if (w > h * 1.15) return fin({ ok: false, motivo: 'La foto debe ser vertical o cuadrada, con la cara de frente.' });
      const c = document.createElement('canvas'); c.width = 160; c.height = 200; const x = c.getContext('2d'), k = Math.max(160 / w, 200 / h);
      x.fillStyle = '#fff'; x.fillRect(0, 0, 160, 200); x.drawImage(img, (160 - w * k) / 2, 0, w * k, h * k);
      fin({ ok: true, thumb: c.toDataURL('image/jpeg', 0.72) });
    };
    img.src = url;
  });

  // Fila del campo: miniatura, texto, estado y botón. `f` = { estado, thumb, archivo, motivo }; `attr` va en el input (para engancharlo).
  const campo = (f, attr, opt) => {
    f = f || {}; opt = opt || {};
    const est = f.estado || 'falta', bloqueado = !!opt.bloqueado, tiene = est === 'ok' || est === 'no';
    return `<div class="ish-foto${est === 'no' ? ' ish-foto--no' : ''}"><span class="ish-foto__img">${f.thumb ? `<img src="${f.thumb}" alt="Foto cargada">` : PERSONA}</span>` +
      `<div class="ish-foto__t"><span class="nwt-text-font-medium">${esc(opt.titulo || 'Foto tipo documento')}${opt.req === false ? '' : '<span class="nwt-input-box__required">*</span>'}</span>` +
      `<small class="nwt-smalltext-font-regular ish-cert-sub">JPG o PNG · máx. ${MB} MB · de frente, fondo claro y sin gafas oscuras. La plataforma la valida sola.</small>` +
      `${est === 'no' && f.motivo ? `<small class="ish-foto__m" role="alert">${esc(f.motivo)}</small>` : ''}${est === 'ok' && f.archivo ? `<small class="nwt-smalltext-font-regular ish-cert-sub">${esc(f.archivo)}</small>` : ''}</div>` +
      `${badge(est)}` +
      (bloqueado ? '' : `<label class="nwt-button ish-ext-subir${est === 'validando' ? ' ish-foto__off' : ''}" nwt-variant="mute" nwt-size="small"><span class="nwt-button__content">${tiene ? 'Cambiar foto' : 'Subir foto'}</span><input type="file" hidden accept="image/jpeg,image/png" ${attr}${est === 'validando' ? ' disabled' : ''}></label>`) + `</div>`;
  };

  window.ACRED_FOTO = { validar, campo, badge };
})();
