/**
 * Paletas del sitio público — una sola definición para los tres lugares
 * que pintan el sitio:
 *   · el sitio público (layout raíz: pisa las variables de :root);
 *   · el lienzo del Editor de página del ADMIN (pisa las de :host);
 *   · el selector de «Colores» del ADMIN (muestras y vista previa).
 *
 * Todo el CSS de home-blocks y del sitio usa las variables de
 * `01-variables.css` (`--color-primary-600`, etc.), así que cambiar
 * estos valores cambia todo de una sola vez: header, portada, botones,
 * tarjetas, pie, ficha, formularios.
 *
 * Por qué paletas armadas y no un color libre: cada una está probada
 * para que el texto blanco sobre el botón principal y sobre las bandas
 * oscuras tenga contraste AA (≥ 4,5:1), y para que los grises de fondo
 * acompañen la temperatura del color (gris frío con azul, cálido con
 * bordó). Con un color suelto eso no se puede garantizar.
 *
 * Roles:
 *   primary   — la marca: bandas oscuras (portada, pie, CTA final),
 *               links, íconos, botones secundarios. 900 → 700 → 600 → 100.
 *   secondary — la acción: el botón principal («Buscar», «Consultar»),
 *               precios. 700 → 600 → 500 → 100.
 *   accent    — detalles: estrellas, etiqueta «Destacada». 600 / 100.
 *   neutros   — fondos, bordes y texto, teñidos apenas hacia la marca.
 */

export type SitePaletteId =
  | 'verde-rio'
  | 'grafito'
  | 'monocromo'
  | 'azul-marino'
  | 'petroleo'
  | 'bordo'
  | 'oliva';

export interface SitePaletteColors {
  'primary-900': string;
  'primary-700': string;
  'primary-600': string;
  'primary-100': string;
  'secondary-700': string;
  'secondary-600': string;
  'secondary-500': string;
  'secondary-100': string;
  'accent-600': string;
  'accent-100': string;
  'bg-page': string;
  'bg-alt': string;
  border: string;
  'border-strong': string;
  'text-secondary': string;
  'text-primary': string;
}

export interface SitePalette {
  id: SitePaletteId;
  name: string;
  /** Una línea para el selector: qué transmite. */
  description: string;
  colors: SitePaletteColors;
}

export const DEFAULT_SITE_PALETTE: SitePaletteId = 'verde-rio';

export const SITE_PALETTES: readonly SitePalette[] = [
  {
    id: 'verde-rio',
    name: 'Verde y terracota',
    description: 'Cálida y cercana. La de siempre.',
    colors: {
      'primary-900': '#0A2C28',
      'primary-700': '#0D3733',
      'primary-600': '#144C46',
      'primary-100': '#E7EFEE',
      'secondary-700': '#7C3419',
      'secondary-600': '#A24725',
      'secondary-500': '#C1592F',
      'secondary-100': '#FBEAE1',
      'accent-600': '#D6A429',
      'accent-100': '#FBF1DC',
      'bg-page': '#F6F7F6',
      'bg-alt': '#ECEDEB',
      border: '#DADDDA',
      'border-strong': '#8C9390',
      'text-secondary': '#4A5250',
      'text-primary': '#1B2523',
    },
  },
  {
    id: 'grafito',
    name: 'Negro y bronce',
    description: 'Elegante y exclusiva, para propiedades de alta gama.',
    colors: {
      'primary-900': '#0A0A0A',
      'primary-700': '#121212',
      'primary-600': '#1F1F1F',
      'primary-100': '#EDEDEB',
      'secondary-700': '#6F5330',
      'secondary-600': '#8C6A3F',
      'secondary-500': '#A8844F',
      'secondary-100': '#F4EEE4',
      'accent-600': '#C2A06B',
      'accent-100': '#F6F0E6',
      'bg-page': '#F7F6F4',
      'bg-alt': '#EDECE9',
      border: '#DCDAD6',
      'border-strong': '#8F8C86',
      'text-secondary': '#4D4B47',
      'text-primary': '#171717',
    },
  },
  {
    id: 'monocromo',
    name: 'Blanco y negro',
    description: 'Minimalista: deja todo el protagonismo a las fotos.',
    colors: {
      'primary-900': '#000000',
      'primary-700': '#0D0D0D',
      'primary-600': '#1A1A1A',
      'primary-100': '#EEEEEE',
      'secondary-700': '#000000',
      'secondary-600': '#141414',
      'secondary-500': '#333333',
      'secondary-100': '#EFEFEF',
      'accent-600': '#9A9A9A',
      'accent-100': '#F2F2F2',
      'bg-page': '#F6F6F6',
      'bg-alt': '#ECECEC',
      border: '#DCDCDC',
      'border-strong': '#8E8E8E',
      'text-secondary': '#4A4A4A',
      'text-primary': '#141414',
    },
  },
  {
    id: 'azul-marino',
    name: 'Azul marino y coral',
    description: 'Seria y confiable, con un toque cálido en los botones.',
    colors: {
      'primary-900': '#081829',
      'primary-700': '#0B2036',
      'primary-600': '#13304F',
      'primary-100': '#E6ECF3',
      'secondary-700': '#8C3A1D',
      'secondary-600': '#B2502A',
      'secondary-500': '#CC6236',
      'secondary-100': '#FBEBE3',
      'accent-600': '#D1A13A',
      'accent-100': '#FAF1DD',
      'bg-page': '#F5F7F9',
      'bg-alt': '#EAEEF2',
      border: '#D7DDE4',
      'border-strong': '#8A94A0',
      'text-secondary': '#475261',
      'text-primary': '#152233',
    },
  },
  {
    id: 'petroleo',
    name: 'Petróleo y mostaza',
    description: 'Moderna y fresca, con carácter.',
    colors: {
      'primary-900': '#062731',
      'primary-700': '#09313D',
      'primary-600': '#0F4453',
      'primary-100': '#E4EEF1',
      'secondary-700': '#7E5A0E',
      'secondary-600': '#946A12',
      'secondary-500': '#B48419',
      'secondary-100': '#F9F0DC',
      'accent-600': '#E0B13F',
      'accent-100': '#FBF3DF',
      'bg-page': '#F5F7F8',
      'bg-alt': '#E9EFF0',
      border: '#D6DEE0',
      'border-strong': '#89979B',
      'text-secondary': '#46555A',
      'text-primary': '#13262B',
    },
  },
  {
    id: 'bordo',
    name: 'Bordó y dorado',
    description: 'Clásica y tradicional, de estudio con trayectoria.',
    colors: {
      'primary-900': '#2E0913',
      'primary-700': '#3D0D1A',
      'primary-600': '#5A1627',
      'primary-100': '#F4E8EB',
      'secondary-700': '#6F5016',
      'secondary-600': '#8B661C',
      'secondary-500': '#A97D26',
      'secondary-100': '#F7EFDC',
      'accent-600': '#C9A045',
      'accent-100': '#F8F0DF',
      'bg-page': '#F8F6F5',
      'bg-alt': '#EFEBE9',
      border: '#DED8D5',
      'border-strong': '#948B87',
      'text-secondary': '#544A47',
      'text-primary': '#231A1C',
    },
  },
  {
    id: 'oliva',
    name: 'Oliva y arena',
    description: 'Natural y serena: campo, quintas, barrios abiertos.',
    colors: {
      'primary-900': '#20261A',
      'primary-700': '#2A3120',
      'primary-600': '#3D482C',
      'primary-100': '#EEF0E8',
      'secondary-700': '#77461F',
      'secondary-600': '#985C2A',
      'secondary-500': '#B37238',
      'secondary-100': '#F7EDE2',
      'accent-600': '#C9A13B',
      'accent-100': '#F8F1DE',
      'bg-page': '#F7F6F2',
      'bg-alt': '#EDEBE4',
      border: '#DCD9CF',
      'border-strong': '#8F8B7F',
      'text-secondary': '#4E4B42',
      'text-primary': '#1E1F18',
    },
  },
];

export function isSitePaletteId(value: unknown): value is SitePaletteId {
  return typeof value === 'string' && SITE_PALETTES.some((p) => p.id === value);
}

/** La paleta pedida, o la de siempre si el valor no existe (dato viejo, vacío o mal escrito). */
export function getSitePalette(id: string | null | undefined): SitePalette {
  return SITE_PALETTES.find((p) => p.id === id) ?? (SITE_PALETTES[0] as SitePalette);
}

/**
 * Las declaraciones `--color-*: valor;` de la paleta, listas para meter en
 * una regla. Para la paleta de siempre devuelve '' (ya está en
 * `01-variables.css`; no hace falta repetirla en cada página).
 */
export function sitePaletteDeclarations(id: string | null | undefined): string {
  const palette = getSitePalette(id);
  if (palette.id === DEFAULT_SITE_PALETTE) return '';
  return Object.entries(palette.colors)
    .map(([token, value]) => `--color-${token}:${value};`)
    .join('');
}

/**
 * La regla CSS completa. `selector` = `html:root` en el sitio (más
 * específico que el `:root` de 01-variables, así gana sin depender del
 * orden de las hojas) y `:host` en el lienzo del editor.
 */
export function sitePaletteCss(id: string | null | undefined, selector = 'html:root'): string {
  const decl = sitePaletteDeclarations(id);
  return decl ? `${selector}{${decl}}` : '';
}
