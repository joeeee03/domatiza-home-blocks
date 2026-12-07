/**
 * La marca de la inmobiliaria cuando todavía no subió su logo o una foto: un monograma con sus iniciales y un panel
 * con su nombre, en los colores de su paleta. Así un sitio recién creado se ve terminado (nunca una imagen rota ni el
 * logo de otro) y, en cuanto la inmobiliaria sube su logo o su foto, esto deja de mostrarse solo.
 *
 * Lo usan el sitio público (encabezado, pie, autor del blog, agente, «Nuestra historia», testimonios) y el canvas del
 * Editor de página del panel. Estilos en `styles/28-marca.css`.
 */

/* Palabras que no identifican a una inmobiliaria: «Inmobiliaria Pérez» → «P», «Aime Becce Propiedades» → «AB». */
const GENERIC_WORDS = new Set([
  'inmobiliaria',
  'inmobiliario',
  'inmobiliarias',
  'propiedades',
  'propiedad',
  'inmuebles',
  'negocios',
  'bienes',
  'raices',
  'estudio',
  'grupo',
  'consultora',
  'asesores',
  'servicios',
  'de',
  'del',
  'la',
  'las',
  'los',
  'el',
  'y',
  'e',
  'sa',
  'srl',
  'sas',
]);

const fold = (word: string) =>
  word
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/gi, '')
    .toLowerCase();

/** Hasta dos iniciales que identifican a la empresa («Paulinsky» → «P», «Aime Becce Propiedades» → «AB»). */
export function brandInitials(name: string | null | undefined): string {
  const words = (name ?? '').split(/[\s\-–—·.,/&+]+/).filter((w) => fold(w));
  const meaningful = words.filter((w) => !GENERIC_WORDS.has(fold(w)));
  const pick = (meaningful.length ? meaningful : words).slice(0, 2);
  const initials = pick.map((w) => (Array.from(w.replace(/^[^\p{L}\p{N}]+/u, ''))[0] ?? '').toLocaleUpperCase('es-AR')).join('');
  return initials || '•';
}

export interface BrandMonogramProps {
  companyName: string;
  /** Sobre fondo oscuro (pie): borde claro en vez de sombra. */
  onDark?: boolean;
  className?: string;
}

/** Cuadrado con las iniciales, del tamaño de su contenedor (escala la letra sola). Decorativo: el nombre ya está al lado. */
export function BrandMonogram({ companyName, onDark = false, className = '' }: BrandMonogramProps) {
  const initials = brandInitials(companyName);
  return (
    <span
      className={`brand-monogram${onDark ? ' brand-monogram--on-dark' : ''}${initials.length > 1 ? ' brand-monogram--pair' : ''}${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <span className="brand-monogram-letters">{initials}</span>
    </span>
  );
}

export interface BrandPanelProps {
  companyName: string;
  /** «San Nicolás, Buenos Aires». Opcional. */
  place?: string | null;
  className?: string;
}

/** Panel con la marca para el lugar de una foto que todavía no se subió (ej. «Nuestra historia»). */
export function BrandPanel({ companyName, place, className = '' }: BrandPanelProps) {
  return (
    <div className={`brand-panel${className ? ` ${className}` : ''}`} role="img" aria-label={companyName}>
      <BrandMonogram companyName={companyName} onDark className="brand-panel-mark" />
      <span className="brand-panel-name">{companyName}</span>
      {place && <span className="brand-panel-place">{place}</span>}
    </div>
  );
}

/**
 * El mismo monograma como SVG suelto, para el ícono de la pestaña cuando la inmobiliaria no subió logo (el navegador
 * no ve los colores de la página, así que van escritos). Devuelve un `data:` URL listo para `<link rel="icon">`.
 */
export function brandFaviconDataUrl(companyName: string, background: string, accent: string): string {
  const initials = brandInitials(companyName).slice(0, 2);
  const size = initials.length > 1 ? 30 : 38;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
    `<rect width="64" height="64" rx="14" fill="${background}"/>` +
    `<rect x="14" y="52" width="36" height="4" rx="2" fill="${accent}"/>` +
    `<text x="32" y="${initials.length > 1 ? 41 : 44}" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="${size}" fill="#fff">${escapeXml(initials)}</text>` +
    `</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function escapeXml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c] ?? c);
}
