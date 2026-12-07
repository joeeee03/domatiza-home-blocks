/**
 * Paletas armadas con el color exacto de la marca (el del logo o uno
 * elegido con el cuentagotas). Se guardan como un id que lleva el color:
 *   color-c2202b          → «Tu color»: bandas oscuras con
 *                            el tono de la marca, botones con la marca.
 *   color-c2202b-grafito  → «Tu color con grafito»: bandas gris oscuro y la
 *                            marca en botones, precios e íconos (lo que
 *                            hacen las marcas con un color fuerte).
 *
 * El color se respeta tal cual cuando se puede leer bien; si no (un
 * amarillo, un celeste claro) se oscurece lo justo, sin cambiar el tono,
 * hasta pasar los mismos contrastes que las paletas armadas. Así cualquier
 * color da un sitio legible.
 */
import { contrastRatio, hexToOklch, oklchToHex } from './colorMath';
import type { BrandPaletteId, SitePalette, SitePaletteColors } from './palettes';

export type BrandPaletteVariant = 'marca' | 'grafito';

const ID_RE = /^color-([0-9a-f]{6})(-grafito)?$/;
const WHITE = '#FFFFFF';

/** Lo que se le pide a cualquier paleta (las armadas y las de color propio): mismo criterio que el test. */
export function paletteContrastIssues(c: SitePaletteColors): string[] {
  const checks: [string, number, number][] = [
    ['blanco sobre la marca', contrastRatio(WHITE, c['primary-600']), 7],
    ['blanco sobre la marca oscura', contrastRatio(WHITE, c['primary-700']), 7],
    ['blanco sobre el botón', contrastRatio(WHITE, c['secondary-600']), 4.5],
    ['blanco sobre el botón (hover)', contrastRatio(WHITE, c['secondary-700']), 4.5],
    ['precios sobre el fondo', contrastRatio(c['secondary-600'], c['bg-page']), 4.5],
    ['links sobre el fondo', contrastRatio(c['primary-600'], c['bg-page']), 4.5],
    ['íconos de marca en su fondo', contrastRatio(c['primary-600'], c['primary-100']), 4.5],
    ['íconos de acción en su fondo', contrastRatio(c['secondary-600'], c['secondary-100']), 4.5],
    ['detalle sobre la banda oscura', contrastRatio(c['accent-600'], c['primary-700']), 3],
    ['texto gris sobre el fondo', contrastRatio(c['text-secondary'], c['bg-page']), 7],
    ['texto gris sobre el fondo alterno', contrastRatio(c['text-secondary'], c['bg-alt']), 6],
    ['bordes marcados', contrastRatio(c['border-strong'], c['bg-page']), 2.9],
  ];
  return checks.filter(([, v, min]) => v < min).map(([name, v, min]) => `${name}: ${v.toFixed(2)} < ${min}`);
}

/**
 * El tono más claro posible (sin pasar `maxL`) que todavía da `minContrast`
 * con texto blanco. Busca por claridad, mismo tono y croma.
 */
function darkEnough(maxL: number, C: number, H: number, minContrast: number): string {
  const top = oklchToHex(maxL, C, H);
  if (contrastRatio(WHITE, top) >= minContrast) return top;
  let lo = 0;
  let hi = maxL;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (contrastRatio(WHITE, oklchToHex(mid, C, H)) >= minContrast) lo = mid;
    else hi = mid;
  }
  return oklchToHex(lo, C, H);
}

function neutrals(H: number, nc: number) {
  return {
    'bg-page': oklchToHex(0.975, nc * 0.6, H),
    'bg-alt': oklchToHex(0.942, nc * 0.9, H),
    border: oklchToHex(0.892, nc * 1.1, H),
    'border-strong': oklchToHex(0.64, nc * 1.6, H),
    'text-secondary': oklchToHex(0.43, nc * 2, H),
    'text-primary': oklchToHex(0.235, nc * 2.6, H),
  };
}

/** Arma la paleta para un color de marca (`#RRGGBB`). */
export function buildBrandPalette(hex: string, variant: BrandPaletteVariant = 'marca'): SitePalette {
  const brand = hex.toUpperCase();
  const [L, rawC, rawH] = hexToOklch(brand);
  const gray = rawC < 0.02;
  const H = gray ? 250 : rawH;
  const C = gray ? 0 : rawC;
  const nc = gray ? 0.004 : 0.007;

  // Acción: el color tal cual si se lee bien; si no, el mismo tono más oscuro. Se pide 5:1 (no 4,5) para que
  // también aguante sobre el fondo gris claro y sobre su propio tinte.
  let action = darkEnough(Math.min(L, 0.9), C, H, 5);
  const [aL] = hexToOklch(action);

  let primary: string;
  if (variant === 'grafito') {
    primary = oklchToHex(0.27, gray ? 0 : Math.min(C * 0.12, 0.014), H);
  } else {
    // La marca en las bandas: si el color ya es oscuro se usa tal cual; si no, el mismo tono bien oscuro.
    primary = darkEnough(Math.min(L, aL - 0.06, 0.42), Math.min(C, 0.13), H, 7.5);
  }
  const [pL, pC] = hexToOklch(primary);

  // Si la marca y el botón quedaron casi iguales (un azul marino, por ejemplo), el botón va un poco más vivo.
  if (variant === 'marca' && Math.abs(aL - pL) < 0.05) {
    action = darkEnough(Math.min(pL + (gray ? 0.18 : 0.12), 0.9), gray ? 0 : Math.max(C, 0.1), H, 5);
  }
  const [sL, sC] = hexToOklch(action);

  const colors: SitePaletteColors = {
    'primary-900': oklchToHex(pL - 0.1, pC * 0.85, H),
    'primary-700': oklchToHex(pL - 0.055, pC * 0.92, H),
    'primary-600': primary,
    'primary-100': oklchToHex(0.955, Math.min(Math.max(pC, C) * 0.22, 0.022), H),
    'secondary-700': oklchToHex(sL - 0.085, sC * 0.95, H),
    'secondary-600': action,
    'secondary-500': oklchToHex(Math.min(sL + 0.075, 0.8), sC, H),
    'secondary-100': oklchToHex(0.962, Math.min(sC * 0.22, 0.03), H),
    'accent-600': gray ? '#C9A24A' : oklchToHex(0.8, Math.min(C, 0.14), H),
    'accent-100': gray ? '#F8F1DF' : oklchToHex(0.965, Math.min(C * 0.25, 0.035), H),
    ...neutrals(H, nc),
  };

  // Un color claro (amarillo, celeste, rosa) no sirve de botón con letra blanca, pero sí como detalle sobre las
  // bandas oscuras: ahí va exacto, así el color del logo se ve tal cual en el sitio.
  if (!gray && L >= 0.6 && contrastRatio(brand, colors['primary-700']) >= 3) {
    colors['accent-600'] = brand;
    colors['accent-100'] = oklchToHex(0.965, Math.min(C * 0.25, 0.035), H);
  }

  // Red de seguridad: si algún borde de la gama no llegó, se oscurece la pieza que falla.
  for (let i = 0; i < 12 && paletteContrastIssues(colors).length; i++) {
    const [l6, c6] = hexToOklch(colors['secondary-600']);
    colors['secondary-600'] = oklchToHex(l6 - 0.02, c6, H);
    colors['secondary-700'] = oklchToHex(l6 - 0.105, c6 * 0.95, H);
    const [l1, c1] = hexToOklch(colors['primary-600']);
    if (contrastRatio(WHITE, colors['primary-700']) < 7 || contrastRatio(WHITE, colors['primary-600']) < 7) {
      colors['primary-600'] = oklchToHex(l1 - 0.02, c1, H);
      colors['primary-700'] = oklchToHex(l1 - 0.075, c1 * 0.92, H);
      colors['primary-900'] = oklchToHex(l1 - 0.12, c1 * 0.85, H);
    }
  }

  const id: BrandPaletteId = `color-${brand.slice(1).toLowerCase()}${variant === 'grafito' ? '-grafito' : ''}`;
  return {
    id,
    name: variant === 'grafito' ? 'Tu color con grafito' : 'Tu color',
    description:
      variant === 'grafito'
        ? `Gris oscuro y ${brand} en botones, precios e íconos.`
        : `Armada con ${brand}: tu color en la portada, el pie y los botones.`,
    families: [],
    colors,
  };
}

/**
 * Las dos variantes para un color, la que mejor le queda primero: con un color claro (amarillo, celeste) el sitio
 * se ve mejor con grafito; con uno oscuro o intenso, con la marca en todo el sitio.
 */
export function brandPaletteOptions(hex: string): SitePalette[] {
  const [L, C] = hexToOklch(hex);
  const both = [buildBrandPalette(hex, 'marca'), buildBrandPalette(hex, 'grafito')];
  return L >= 0.7 || C < 0.02 ? both.reverse() : both;
}

/** Si el id es de una paleta de color propio, la arma; si no, `null`. */
export function brandPaletteFromId(id: string | null | undefined): SitePalette | null {
  const m = typeof id === 'string' ? ID_RE.exec(id) : null;
  if (!m) return null;
  return buildBrandPalette(`#${m[1]}`, m[2] ? 'grafito' : 'marca');
}

export function isBrandPaletteId(id: unknown): boolean {
  return typeof id === 'string' && ID_RE.test(id);
}
