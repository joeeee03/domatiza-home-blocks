/**
 * Paletas con el color de la marca (el del logo o uno elegido con el
 * cuentagotas), armadas como las combinaciones que mejor quedan — no
 * pintando todo del mismo color.
 *
 * Lo que hace que «Rojo y grafito» se vea impecable, y que acá se repite
 * para cualquier color:
 *   · una BASE oscura y sobria para las bandas (portada, pie, CTA):
 *     grafito, azul noche o negro, la que mejor le va a ese tono;
 *   · el color de la marca en lo que tiene que llamar la atención:
 *     botones, precios, íconos;
 *   · un DETALLE dorado (o el amarillo de la marca, si es amarillo);
 *   · grises neutros, sin teñir con la marca (nada de fondos rosados).
 * Sólo cuando la marca ya es oscura y sobria (azul marino, verde inglés,
 * bordó, petróleo) va ella misma en las bandas, y los botones llevan su
 * compañero clásico (coral, terracota, dorado, mostaza).
 *
 * El color se respeta tal cual cuando se lee bien; si no (un celeste
 * claro, un rosa pastel) se oscurece lo justo sin cambiar el tono. Un
 * amarillo no sirve de botón con letra blanca: ahí los botones van con la
 * base y el amarillo exacto queda en los detalles (como las marcas negras
 * y amarillas).
 *
 * Se guardan como `color-<hex>-<base>` (base: grafito, noche, negro o
 * marca). `color-<hex>` solo (versión anterior) se lee como la primera
 * opción para ese color.
 */
import { contrastRatio, hexToOklch, oklchToHex } from './colorMath';
import type { BrandPaletteId, SitePalette, SitePaletteColors } from './palettes';

export type BrandPaletteVariant = 'grafito' | 'noche' | 'negro' | 'marca';

const ID_RE = /^color-([0-9a-f]{6})(?:-(grafito|noche|negro|marca))?$/;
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

/* ---- Bases y compañeros ---------------------------------------------- */

interface Base {
  name: string;
  primary: string;
  /** Tono y croma de los grises (apenas: fríos con el azul noche, neutros con el grafito). */
  nh: number;
  nc: number;
}

const BASES: Record<Exclude<BrandPaletteVariant, 'marca'>, Base> = {
  grafito: { name: 'grafito', primary: '#25272C', nh: 260, nc: 0.003 },
  noche: { name: 'azul noche', primary: '#14243F', nh: 255, nc: 0.006 },
  negro: { name: 'negro', primary: '#171717', nh: 70, nc: 0.002 },
};

const GOLD = '#E2B04A';
const GOLD_SOFT = '#FBF3E0';

type Family = 'rojo' | 'naranja' | 'amarillo' | 'verde' | 'turquesa' | 'azul' | 'violeta' | 'rosa' | 'neutro';

/** De qué familia es un color (por su tono OKLCH). Los marrones caen en naranja y los grises en neutro. */
function familyOf(hex: string): Family {
  const [, C, h] = hexToOklch(hex);
  if (C < 0.03) return 'neutro';
  // Rojizos y anaranjados apagados: marrones (van con los naranjas: base grafito, compañero turquesa).
  if (h >= 15 && h < 75 && C < 0.09) return 'naranja';
  if (h < 15 || h >= 345) return 'rosa';
  if (h < 45) return 'rojo';
  if (h < 75) return 'naranja';
  if (h < 115) return 'amarillo';
  if (h < 172) return 'verde';
  if (h < 218) return 'turquesa';
  if (h < 280) return 'azul';
  if (h < 330) return 'violeta';
  return 'rosa';
}

/** El nombre del color en castellano, para nombrar la paleta («Tu rojo con grafito»). */
export function colorNameEs(hex: string): string {
  const [L, C, h] = hexToOklch(hex);
  const fam = familyOf(hex);
  switch (fam) {
    case 'neutro':
      return L < 0.3 ? 'negro' : 'gris';
    case 'rosa':
      return L < 0.42 ? 'bordó' : C > 0.15 ? 'fucsia' : 'rosa';
    case 'rojo':
      return L < 0.42 ? 'bordó' : 'rojo';
    case 'naranja':
      return L < 0.55 || C < 0.09 ? 'marrón' : 'naranja';
    case 'amarillo':
      return L < 0.62 || C < 0.09 ? 'dorado' : 'amarillo';
    case 'verde':
      return h > 150 && L < 0.5 ? 'verde inglés' : 'verde';
    case 'turquesa':
      return L < 0.45 ? 'petróleo' : 'turquesa';
    case 'azul':
      if (L >= 0.62) return 'celeste';
      return L < 0.4 ? 'azul marino' : 'azul';
    case 'violeta':
      return 'violeta';
  }
}

/** Las bases que mejor le quedan a cada familia, de mejor a peor. */
const BASE_ORDER: Record<Family, Exclude<BrandPaletteVariant, 'marca'>[]> = {
  rojo: ['grafito', 'noche', 'negro'],
  naranja: ['grafito', 'noche', 'negro'],
  amarillo: ['negro', 'noche', 'grafito'],
  verde: ['grafito', 'negro', 'noche'],
  turquesa: ['noche', 'grafito', 'negro'],
  azul: ['noche', 'grafito', 'negro'],
  violeta: ['grafito', 'negro', 'noche'],
  rosa: ['grafito', 'noche', 'negro'],
  neutro: ['negro', 'grafito', 'noche'],
};

/** Para una marca oscura en las bandas: el color de los botones que la acompaña (los clásicos de las armadas). */
const PARTNER: Record<Family, { name: string; hex: string }> = {
  azul: { name: 'coral', hex: '#B2502A' },
  turquesa: { name: 'mostaza', hex: '#946A12' },
  verde: { name: 'terracota', hex: '#A24725' },
  rojo: { name: 'dorado', hex: '#8B661C' },
  rosa: { name: 'dorado', hex: '#8B661C' },
  violeta: { name: 'dorado', hex: '#8A6516' },
  naranja: { name: 'turquesa', hex: '#0B737C' },
  amarillo: { name: 'azul', hex: '#1D58C9' },
  neutro: { name: 'bronce', hex: '#8C6A3F' },
};

/** ¿La marca es lo bastante oscura y sobria para ir ella misma en la portada y el pie? */
function canLeadBands(hex: string): boolean {
  const [L, C] = hexToOklch(hex);
  return L <= 0.48 && C >= 0.03 && C <= 0.16 && contrastRatio(WHITE, hex) >= 6;
}

/* ---- Armado ---------------------------------------------------------- */

/**
 * El tono más claro posible (sin pasar `maxL`) que todavía da `minContrast` con texto blanco. `drift` gira el tono a
 * medida que se oscurece, como hace el ojo con los pigmentos: un naranja oscurecido sin girar se ve marrón ocre y un
 * verde lima se ve oliva; corridos unos grados (hacia el rojo / hacia el verde pleno) siguen leyéndose naranja y verde.
 */
function darkEnough(maxL: number, C: number, H: number, minContrast: number, drift = 0): string {
  const at = (l: number) => oklchToHex(l, C, H + drift * Math.min(1, Math.max(0, maxL - l) / 0.2));
  const top = at(maxL);
  if (contrastRatio(WHITE, top) >= minContrast) return top;
  let lo = 0;
  let hi = maxL;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (contrastRatio(WHITE, at(mid)) >= minContrast) lo = mid;
    else hi = mid;
  }
  return at(lo);
}

/** Cuánto girar el tono al oscurecer la marca para el botón (ver `darkEnough`). */
function shadeDrift(C: number, H: number): number {
  if (C >= 0.09 && H >= 30 && H < 75) return -10; // naranjas: hacia el naranja quemado, no el ocre
  if (C >= 0.06 && H >= 110 && H < 140) return 8; // verdes lima: hacia el verde, no el oliva
  return 0;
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

function scaleFromPrimary(primary: string) {
  const [L, C, H] = hexToOklch(primary);
  return {
    'primary-900': oklchToHex(L - 0.1, C * 0.85, H),
    'primary-700': oklchToHex(L - 0.055, C * 0.92, H),
    'primary-600': primary,
    'primary-100': oklchToHex(0.955, Math.min(C * 0.22, 0.02), C < 0.02 ? 250 : H),
  };
}

function scaleFromAction(action: string) {
  const [L, C, H] = hexToOklch(action);
  return {
    'secondary-700': oklchToHex(L - 0.085, C * 0.95, H),
    'secondary-600': action,
    'secondary-500': oklchToHex(Math.min(L + 0.075, 0.8), C, H),
    'secondary-100': oklchToHex(0.962, Math.min(C * 0.22, 0.03), C < 0.02 ? 250 : H),
  };
}

/** Arma una combinación para un color de marca (`#RRGGBB`) con la base pedida. */
export function buildBrandPalette(hex: string, variant: BrandPaletteVariant = 'grafito'): SitePalette {
  const brand = hex.toUpperCase();
  const [L, C, H] = hexToOklch(brand);
  const fam = familyOf(brand);
  const colorName = colorNameEs(brand);
  // Sin compañero posible, «marca» cae en la primera base de su familia.
  const v: BrandPaletteVariant = variant === 'marca' && !canLeadBands(brand) ? (BASE_ORDER[fam][0] ?? 'grafito') : variant;

  let name: string;
  let description: string;
  let colors: SitePaletteColors;

  if (v === 'marca') {
    const partner = PARTNER[fam];
    const primary = darkEnough(Math.min(L, 0.48), C, H, 7.5);
    colors = {
      ...scaleFromPrimary(primary),
      ...scaleFromAction(partner.hex),
      'accent-600': GOLD,
      'accent-100': GOLD_SOFT,
      ...neutrals(H, 0.005),
    };
    name = `Tu ${colorName} con ${partner.name}`;
    description = `Tu ${brand} en la portada y el pie, botones ${partner.name} y detalles dorados.`;
  } else {
    const base = BASES[v];
    // Un amarillo vivo y claro no da botón (oscurecido es mostaza): va en los detalles. Un dorado sobrio sí: oscurecido
    // queda bronce.
    const lightYellow = fam === 'amarillo' && L >= 0.62 && C >= 0.12;
    // Botón: la marca tal cual si se lee bien (5:1, así aguanta también sobre el gris y su tinte); si no, el
    // mismo tono más oscuro. Un amarillo claro no: el botón va con la base, un punto más clara.
    const [bL, bC, bH] = hexToOklch(base.primary);
    const action = lightYellow ? oklchToHex(bL + 0.06, bC, bH) : darkEnough(Math.min(L, 0.9), C, H, 5, shadeDrift(C, H));
    const bands = scaleFromPrimary(base.primary);
    // Detalle: el amarillo/dorado de la marca si es claro (y se ve sobre la base), si no el dorado de siempre.
    const ownGold = fam === 'amarillo' && L >= 0.6 && contrastRatio(brand, bands['primary-700']) >= 3.2;
    const accent = ownGold ? brand : GOLD;
    colors = {
      ...bands,
      ...scaleFromAction(action),
      'accent-600': accent,
      'accent-100': accent === GOLD ? GOLD_SOFT : oklchToHex(0.965, Math.min(C * 0.25, 0.035), H),
      ...neutrals(base.nh, base.nc),
    };
    name = `Tu ${colorName} con ${base.name}`;
    description = lightYellow
      ? `Base ${base.name}, con tu ${brand} en los detalles.`
      : ownGold
        ? `Base ${base.name}, tu ${brand} en los detalles y un tono más oscuro en botones y precios.`
        : `Base ${base.name}, tu ${brand} en botones y precios, detalles dorados.`;
  }

  // Red de seguridad: si algún borde de la gama no llegó, se oscurece el botón de a poco.
  for (let i = 0; i < 12 && paletteContrastIssues(colors).length; i++) {
    const [l6, c6, h6] = hexToOklch(colors['secondary-600']);
    Object.assign(colors, scaleFromAction(oklchToHex(l6 - 0.02, c6, h6)));
  }

  const id: BrandPaletteId = `color-${brand.slice(1).toLowerCase()}-${v}`;
  return { id, name, description, families: [], colors };
}

/**
 * Las combinaciones para un color, la que mejor le queda primero (hasta 3): con una marca oscura y sobria, ella en
 * la portada con su compañero; después las bases que mejor le van a ese tono.
 */
export function brandPaletteOptions(hex: string, count = 3): SitePalette[] {
  const fam = familyOf(hex.toUpperCase());
  const lead = canLeadBands(hex);
  // Una marca azul oscura ya es «azul noche»: esa base repetiría lo mismo.
  const bases = BASE_ORDER[fam].filter((b) => !(lead && fam === 'azul' && b === 'noche'));
  const variants: BrandPaletteVariant[] = [...(lead ? (['marca'] as const) : []), ...bases];
  return variants.slice(0, count).map((v) => buildBrandPalette(hex, v));
}

/** Si el id es de una paleta de color propio, la arma; si no, `null`. */
export function brandPaletteFromId(id: string | null | undefined): SitePalette | null {
  const m = typeof id === 'string' ? ID_RE.exec(id) : null;
  if (!m) return null;
  const hex = `#${m[1]}`;
  const variant = m[2] as BrandPaletteVariant | undefined;
  return variant ? buildBrandPalette(hex, variant) : (brandPaletteOptions(hex, 1)[0] ?? buildBrandPalette(hex));
}

export function isBrandPaletteId(id: unknown): boolean {
  return typeof id === 'string' && ID_RE.test(id);
}
