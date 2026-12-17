// Pone a cada .js/.css local de las páginas de la app un ?v= con la huella de su contenido.
// Uso: node scripts/versionar-assets.mjs [--check]   (--check no escribe y sale con 1 si algo quedó viejo)
import { createHash } from 'crypto';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP = path.join(raiz, 'mobile/apps/acreditaciones');
const PAGINAS = ['index.html', 'registro.html'];
const soloRevisar = process.argv.includes('--check');

const huella = (f) => createHash('sha1').update(readFileSync(f)).digest('hex').slice(0, 8);
const REF = /((?:src|href)=["'])([\w./-]+\.(?:js|css))(?:\?v=[\w.]*)?(["'])/g;

let viejos = 0;
for (const p of PAGINAS) {
  const archivo = path.join(APP, p);
  const antes = readFileSync(archivo, 'utf8');
  const despues = antes.replace(REF, (todo, a, ruta, z) => {
    const f = path.join(APP, ruta);
    if (ruta.startsWith('/') || ruta.includes('..') || !existsSync(f)) return todo;
    // vendor/ sin ?v=: cambia solo al sincronizar el SDK, y un módulo pedido con dos URLs se carga dos veces.
    if (ruta.startsWith('assets/vendor/')) return a + ruta + z;
    return a + ruta + '?v=' + huella(f) + z;
  });
  if (despues === antes) continue;
  const n = antes.split('\n').filter((l, i) => l !== despues.split('\n')[i]).length;
  viejos += n;
  if (soloRevisar) console.log(`${p}: ${n} línea(s) con ?v= viejo`);
  else { writeFileSync(archivo, despues); console.log(`${p}: ${n} línea(s) actualizadas`); }
}
if (!viejos) console.log('?v= al día');
if (soloRevisar && viejos) { console.log('Corre: npm run assets'); process.exit(1); }
