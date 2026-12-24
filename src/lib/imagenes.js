// Busca fotos y logos en la carpeta public/img al momento de construir la web.
// Si un archivo no existe, la web simplemente no muestra ese espacio:
// nunca quedan recuadros vacíos.
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = path.join(process.cwd(), 'public', 'img');
const EXTENSIONES = ['.svg', '.png', '.webp', '.jpg', '.jpeg'];

/** Devuelve la ruta pública de public/img/<carpeta>/<nombre>.<ext> o null. */
export function buscarImagen(carpeta, nombre) {
  for (const ext of EXTENSIONES) {
    const archivo = path.join(RAIZ, carpeta, nombre + ext);
    if (fs.existsSync(archivo)) return `/img/${carpeta}/${nombre}${ext}`;
  }
  return null;
}

/** Lista todas las imágenes de una carpeta, ordenadas por nombre de archivo. */
export function listarImagenes(carpeta) {
  const dir = path.join(RAIZ, carpeta);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => EXTENSIONES.includes(path.extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, 'es'))
    .map((f) => ({
      src: `/img/${carpeta}/${f}`,
      // "01-cargill.png" -> "cargill"
      id: path.basename(f, path.extname(f)).replace(/^\d+[-_ ]*/, ''),
      // "01-camara-de-comercio-de-cali.png" -> "Camara de comercio de cali"
      nombre: path
        .basename(f, path.extname(f))
        .replace(/^\d+[-_ ]*/, '')
        .replace(/[-_]+/g, ' ')
        .replace(/^\w/, (c) => c.toUpperCase()),
    }));
}
