/**
 * Paletas del sitio público — una sola definición para los tres lugares
 * que pintan el sitio:
 *   · el sitio público (layout raíz: pisa las variables de :root);
 *   · el lienzo del Editor de página del ADMIN (pisa las de :host);
 *   · el selector de «Colores» del ADMIN (muestras, vista previa y
 *     sugerencias según el logo).
 *
 * Todo el CSS de home-blocks y del sitio usa las variables de
 * `01-variables.css` (`--color-primary-600`, etc.), así que cambiar
 * estos valores cambia todo de una sola vez: header, portada, botones,
 * tarjetas, pie, ficha, formularios.
 *
 * Por qué paletas armadas y no un color libre: cada una está medida para
 * que se lea bien (contraste WCAG):
 *   · texto blanco sobre la marca (600 y 700) ≥ 7:1 — bandas oscuras;
 *   · texto blanco sobre el botón principal ≥ 4,5:1, y ese color como
 *     texto (precios) sobre el fondo ≥ 4,5:1;
 *   · el detalle sobre la banda oscura ≥ 3:1;
 *   · el texto secundario sobre el fondo ≥ 7:1.
 * Los grises de fondo van teñidos apenas hacia la marca (fríos con azul,
 * cálidos con bordó). Con un color suelto nada de eso se puede asegurar.
 * Las escalas nuevas se derivan en OKLCH a partir de tres semillas
 * (marca, acción, detalle); el test de contraste vive en el ADMIN.
 *
 * Roles:
 *   primary   — la marca: bandas oscuras (portada, pie, CTA final),
 *               links, íconos, botones secundarios. 900 → 700 → 600 → 100.
 *   secondary — la acción: el botón principal («Buscar», «Consultar»),
 *               precios. 700 → 600 → 500 → 100.
 *   accent    — detalles: estrellas, etiqueta «Destacada», línea del pie.
 *   neutros   — fondos, bordes y texto, teñidos apenas hacia la marca.
 *
 * Los ids se guardan en la base (company_info.site_palette): no cambiar
 * ni borrar uno existente; se pueden agregar nuevos. Además de estas, hay
 * paletas de color propio (`color-rrggbb`, ver brandPalette.ts).
 */

import { brandPaletteFromId, isBrandPaletteId } from './brandPalette';
import { hexToOklab, type Lab } from './colorMath';

export { buildBrandPalette, brandPaletteFromId, brandPaletteOptions, colorNameEs, isBrandPaletteId, paletteContrastIssues, type BrandPaletteVariant } from './brandPalette';
export { contrastRatio, hexToOklab, hexToOklch, isHexColor, oklabChroma, oklchToHex } from './colorMath';

export type SitePaletteId =
  | 'verde-rio'
  | 'grafito'
  | 'monocromo'
  | 'pizarra'
  | 'negro-amarillo'
  | 'negro-dorado'
  | 'azul-marino'
  | 'azul-dorado'
  | 'azul-rojo'
  | 'azul-amarillo'
  | 'grafito-azul'
  | 'celeste'
  | 'petroleo'
  | 'turquesa'
  | 'grafito-turquesa'
  | 'esmeralda'
  | 'negro-esmeralda'
  | 'verde-lima'
  | 'oliva'
  | 'rojo'
  | 'bordo'
  | 'naranja'
  | 'noche-naranja'
  | 'tierra'
  | 'violeta'
  | 'negro-violeta'
  | 'fucsia'
  | 'noche-fucsia'
  | 'ciruela';

/** Familias por el color del logo: sirven para filtrar el selector. */
export type SitePaletteFamily =
  | 'neutros'
  | 'azules'
  | 'turquesas'
  | 'verdes'
  | 'amarillos'
  | 'naranjas'
  | 'rojos'
  | 'violetas';

export const SITE_PALETTE_FAMILIES: readonly { id: SitePaletteFamily; label: string; dot: string }[] = [
  { id: 'neutros', label: 'Negro y gris', dot: '#2A2A2A' },
  { id: 'azules', label: 'Azul y celeste', dot: '#1D58C9' },
  { id: 'turquesas', label: 'Turquesa', dot: '#0B8A93' },
  { id: 'verdes', label: 'Verde', dot: '#2E8B57' },
  { id: 'amarillos', label: 'Amarillo y dorado', dot: '#E8B320' },
  { id: 'naranjas', label: 'Naranja y marrón', dot: '#D2601A' },
  { id: 'rojos', label: 'Rojo y bordó', dot: '#C2202B' },
  { id: 'violetas', label: 'Violeta y rosa', dot: '#8A3FC4' },
];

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

/** Paleta de color propio: `color-` + el color en hex (y `-grafito` para la variante con gris oscuro). */
export type BrandPaletteId = `color-${string}`;

export interface SitePalette {
  id: SitePaletteId | BrandPaletteId;
  name: string;
  /** Una línea para el selector: qué transmite. */
  description: string;
  /** Con qué colores de logo combina (la primera es la principal). */
  families: readonly SitePaletteFamily[];
  colors: SitePaletteColors;
}

export const DEFAULT_SITE_PALETTE: SitePaletteId = 'verde-rio';

export const SITE_PALETTES: readonly SitePalette[] = [
  {
    id: 'verde-rio',
    name: 'Verde y terracota',
    description: 'Cálida y cercana. La de siempre.',
    families: ['verdes', 'naranjas'],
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
    families: ['neutros'],
    colors: {
      'primary-900': '#0A0A0A',
      'primary-700': '#121212',
      'primary-600': '#1F1F1F',
      'primary-100': '#EDEDEB',
      'secondary-700': '#6F5330',
      'secondary-600': '#8C6A3F',
      'secondary-500': '#A8844F',
      'secondary-100': '#F8F5EF',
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
    families: ['neutros'],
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
    id: 'pizarra',
    name: 'Pizarra y azul',
    description: 'Sobria y actual: gris oscuro con botones azules.',
    families: ['neutros', 'azules'],
    colors: {
      'primary-900': '#151B25',
      'primary-700': '#1E2631',
      'primary-600': '#2B3440',
      'primary-100': '#ECEFF3',
      'secondary-700': '#1A42AD',
      'secondary-600': '#2D5BCF',
      'secondary-500': '#4173E9',
      'secondary-100': '#EBF1FE',
      'accent-600': '#9DB8F2',
      'accent-100': '#EDF3FE',
      'bg-page': '#F5F7FA',
      'bg-alt': '#E9ECF1',
      border: '#D8DCE1',
      'border-strong': '#8A9097',
      'text-secondary': '#4B525A',
      'text-primary': '#171F28',
    },
  },
  {
    id: 'negro-amarillo',
    name: 'Negro y amarillo',
    description: 'Contundente: negro con detalles amarillos.',
    families: ['neutros', 'amarillos'],
    colors: {
      'primary-900': '#040404',
      'primary-700': '#0C0C0C',
      'primary-600': '#181818',
      'primary-100': '#EFEFEF',
      'secondary-700': '#734903',
      'secondary-600': '#935E00',
      'secondary-500': '#AB7427',
      'secondary-100': '#FEEFDD',
      'accent-600': '#F4C20D',
      'accent-100': '#FCF2D9',
      'bg-page': '#F8F7F4',
      'bg-alt': '#EDECE8',
      border: '#DDDBD7',
      'border-strong': '#928F89',
      'text-secondary': '#54514A',
      'text-primary': '#211E16',
    },
  },
  {
    id: 'negro-dorado',
    name: 'Negro y dorado',
    description: 'De lujo y sobria: negro profundo con botones bronce.',
    families: ['amarillos', 'neutros'],
    colors: {
      'primary-900': '#040404',
      'primary-700': '#0B0B0B',
      'primary-600': '#171717',
      'primary-100': '#F0F0F0',
      'secondary-700': '#6A4C0F',
      'secondary-600': '#846427',
      'secondary-500': '#9B7A3E',
      'secondary-100': '#F9F1E4',
      'accent-600': '#B8975A',
      'accent-100': '#FBF2E3',
      'bg-page': '#F7F7F6',
      'bg-alt': '#ECEBEA',
      border: '#DCDBDA',
      'border-strong': '#8D8C8A',
      'text-secondary': '#514F4D',
      'text-primary': '#201E1B',
    },
  },
  {
    id: 'azul-marino',
    name: 'Azul marino y coral',
    description: 'Seria y confiable, con un toque cálido en los botones.',
    families: ['azules', 'naranjas'],
    colors: {
      'primary-900': '#081829',
      'primary-700': '#0B2036',
      'primary-600': '#13304F',
      'primary-100': '#E6ECF3',
      'secondary-700': '#8C3A1D',
      'secondary-600': '#B2502A',
      'secondary-500': '#CC6236',
      'secondary-100': '#FCF0EA',
      'accent-600': '#D1A13A',
      'accent-100': '#FAF1DD',
      'bg-page': '#F5F7F9',
      'bg-alt': '#EAEEF2',
      border: '#D7DDE4',
      'border-strong': '#85909C',
      'text-secondary': '#475261',
      'text-primary': '#152233',
    },
  },
  {
    id: 'azul-dorado',
    name: 'Azul y dorado',
    description: 'Institucional y sólida, de estudio con prestigio.',
    families: ['azules', 'amarillos'],
    colors: {
      'primary-900': '#02132D',
      'primary-700': '#071D3B',
      'primary-600': '#122B4D',
      'primary-100': '#E8F0FB',
      'secondary-700': '#694D01',
      'secondary-600': '#856413',
      'secondary-500': '#9C7A30',
      'secondary-100': '#F9F0DF',
      'accent-600': '#D6B04A',
      'accent-100': '#FCF2DB',
      'bg-page': '#F5F7F9',
      'bg-alt': '#E9ECEF',
      border: '#D8DCE0',
      'border-strong': '#8B9095',
      'text-secondary': '#4C5258',
      'text-primary': '#191F25',
    },
  },
  {
    id: 'azul-rojo',
    name: 'Azul y rojo',
    description: 'Enérgica y reconocible, para marcas azules y rojas.',
    families: ['azules', 'rojos'],
    colors: {
      'primary-900': '#011338',
      'primary-700': '#061E47',
      'primary-600': '#102C5A',
      'primary-100': '#E7F0FE',
      'secondary-700': '#9E0120',
      'secondary-600': '#C21F32',
      'secondary-500': '#DD3E48',
      'secondary-100': '#FFECEB',
      'accent-600': '#E3B341',
      'accent-100': '#FEF2D9',
      'bg-page': '#F5F7FA',
      'bg-alt': '#E9ECF0',
      border: '#D8DCE0',
      'border-strong': '#8B9096',
      'text-secondary': '#4C5259',
      'text-primary': '#181F27',
    },
  },
  {
    id: 'azul-amarillo',
    name: 'Azul y amarillo',
    description: 'Luminosa y confiable, con detalles amarillos.',
    families: ['azules', 'amarillos'],
    colors: {
      'primary-900': '#001435',
      'primary-700': '#051F44',
      'primary-600': '#0F2D57',
      'primary-100': '#E7F0FE',
      'secondary-700': '#063FA8',
      'secondary-600': '#1D58C9',
      'secondary-500': '#3470E3',
      'secondary-100': '#EAF2FF',
      'accent-600': '#F2C21B',
      'accent-100': '#FCF2D9',
      'bg-page': '#F5F7FA',
      'bg-alt': '#E9ECF0',
      border: '#D8DCE0',
      'border-strong': '#8B9096',
      'text-secondary': '#4C5259',
      'text-primary': '#181F27',
    },
  },
  {
    id: 'grafito-azul',
    name: 'Grafito y azul',
    description: 'Moderna y confiable: base grafito con botones azules.',
    families: ['azules', 'neutros'],
    colors: {
      'primary-900': '#0E1014',
      'primary-700': '#181A1E',
      'primary-600': '#25272C',
      'primary-100': '#EFF0F1',
      'secondary-700': '#063FA8',
      'secondary-600': '#1D58C9',
      'secondary-500': '#3470E3',
      'secondary-100': '#ECF3FF',
      'accent-600': '#E2B04A',
      'accent-100': '#FBF3E0',
      'bg-page': '#F6F7F8',
      'bg-alt': '#EBECEE',
      border: '#DADBDD',
      'border-strong': '#8A8C8F',
      'text-secondary': '#4E5053',
      'text-primary': '#1C1E22',
    },
  },
  {
    id: 'celeste',
    name: 'Celeste y azul',
    description: 'Fresca y clara, para marcas celestes.',
    families: ['azules', 'turquesas'],
    colors: {
      'primary-900': '#002D4B',
      'primary-700': '#02395D',
      'primary-600': '#0D4870',
      'primary-100': '#E3F1FD',
      'secondary-700': '#03538A',
      'secondary-600': '#0A6CB0',
      'secondary-500': '#2D83C9',
      'secondary-100': '#E7F3FE',
      'accent-600': '#62C3F0',
      'accent-100': '#E5F6FF',
      'bg-page': '#F4F7FA',
      'bg-alt': '#E7EDF0',
      border: '#D6DCE0',
      'border-strong': '#889196',
      'text-secondary': '#495359',
      'text-primary': '#142027',
    },
  },
  {
    id: 'petroleo',
    name: 'Petróleo y mostaza',
    description: 'Moderna y fresca, con carácter.',
    families: ['turquesas', 'amarillos'],
    colors: {
      'primary-900': '#062731',
      'primary-700': '#09313D',
      'primary-600': '#0F4453',
      'primary-100': '#E4EEF1',
      'secondary-700': '#7E5A0E',
      'secondary-600': '#946A12',
      'secondary-500': '#B48419',
      'secondary-100': '#FCF7EA',
      'accent-600': '#E0B13F',
      'accent-100': '#FBF3DF',
      'bg-page': '#F5F7F8',
      'bg-alt': '#E9EFF0',
      border: '#D6DEE0',
      'border-strong': '#849296',
      'text-secondary': '#46555A',
      'text-primary': '#13262B',
    },
  },
  {
    id: 'turquesa',
    name: 'Turquesa y coral',
    description: 'Luminosa y costera, con detalles coral.',
    families: ['turquesas'],
    colors: {
      'primary-900': '#022A2E',
      'primary-700': '#02373C',
      'primary-600': '#0A464C',
      'primary-100': '#E5F2F4',
      'secondary-700': '#005960',
      'secondary-600': '#0B737C',
      'secondary-500': '#2F8993',
      'secondary-100': '#E2F6F8',
      'accent-600': '#F2906E',
      'accent-100': '#FEEFEA',
      'bg-page': '#F4F8F8',
      'bg-alt': '#E7EDED',
      border: '#D6DDDD',
      'border-strong': '#889192',
      'text-secondary': '#495454',
      'text-primary': '#142121',
    },
  },
  {
    id: 'grafito-turquesa',
    name: 'Grafito y turquesa',
    description: 'Actual y fresca, con el turquesa en cada botón.',
    families: ['turquesas', 'neutros'],
    colors: {
      'primary-900': '#0E1014',
      'primary-700': '#181A1E',
      'primary-600': '#25272C',
      'primary-100': '#EFF0F1',
      'secondary-700': '#016067',
      'secondary-600': '#017B84',
      'secondary-500': '#2D929B',
      'secondary-100': '#E4F7F9',
      'accent-600': '#E2B04A',
      'accent-100': '#FBF3E0',
      'bg-page': '#F6F7F8',
      'bg-alt': '#EBECEE',
      border: '#DADBDD',
      'border-strong': '#8A8C8F',
      'text-secondary': '#4E5053',
      'text-primary': '#1C1E22',
    },
  },
  {
    id: 'esmeralda',
    name: 'Verde esmeralda',
    description: 'Vital y prolija, con detalles dorados.',
    families: ['verdes'],
    colors: {
      'primary-900': '#022D21',
      'primary-700': '#033A2B',
      'primary-600': '#0B4A38',
      'primary-100': '#E5F3ED',
      'secondary-700': '#045A3E',
      'secondary-600': '#0A7552',
      'secondary-500': '#2E8C67',
      'secondary-100': '#E2F7EC',
      'accent-600': '#E8B94A',
      'accent-100': '#FDF2D9',
      'bg-page': '#F4F8F6',
      'bg-alt': '#E8EDEB',
      border: '#D7DDDA',
      'border-strong': '#89918D',
      'text-secondary': '#4A544F',
      'text-primary': '#16211C',
    },
  },
  {
    id: 'negro-esmeralda',
    name: 'Negro y esmeralda',
    description: 'Elegante y natural: verde esmeralda sobre negro.',
    families: ['verdes', 'neutros'],
    colors: {
      'primary-900': '#040404',
      'primary-700': '#0B0B0B',
      'primary-600': '#171717',
      'primary-100': '#F0F0F0',
      'secondary-700': '#045A3E',
      'secondary-600': '#0A7552',
      'secondary-500': '#2E8C67',
      'secondary-100': '#E5F8EE',
      'accent-600': '#E2B04A',
      'accent-100': '#FBF3E0',
      'bg-page': '#F7F7F6',
      'bg-alt': '#ECEBEA',
      border: '#DCDBDA',
      'border-strong': '#8D8C8A',
      'text-secondary': '#514F4D',
      'text-primary': '#201E1B',
    },
  },
  {
    id: 'verde-lima',
    name: 'Verde y lima',
    description: 'Natural y enérgica, para marcas verde claro.',
    families: ['verdes', 'amarillos'],
    colors: {
      'primary-900': '#0A200D',
      'primary-700': '#132B16',
      'primary-600': '#1F3A22',
      'primary-100': '#EAF2EA',
      'secondary-700': '#265B01',
      'secondary-600': '#3B751C',
      'secondary-500': '#518C35',
      'secondary-100': '#E8F6E3',
      'accent-600': '#A9CF3C',
      'accent-100': '#EEF7DE',
      'bg-page': '#F5F7F5',
      'bg-alt': '#EAEDE9',
      border: '#D9DDD7',
      'border-strong': '#8C918A',
      'text-secondary': '#4E534B',
      'text-primary': '#1A2017',
    },
  },
  {
    id: 'oliva',
    name: 'Oliva y arena',
    description: 'Natural y serena: campo, quintas, barrios abiertos.',
    families: ['verdes', 'naranjas'],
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
  {
    id: 'rojo',
    name: 'Rojo y grafito',
    description: 'Fuerte y directa: el rojo de tu marca en cada botón.',
    families: ['rojos', 'neutros'],
    colors: {
      'primary-900': '#0E1014',
      'primary-700': '#181A1E',
      'primary-600': '#25272C',
      'primary-100': '#EEEFF1',
      'secondary-700': '#9E0319',
      'secondary-600': '#C2202B',
      'secondary-500': '#DD3F41',
      'secondary-100': '#FFECEA',
      'accent-600': '#E6B24A',
      'accent-100': '#FEF1DA',
      'bg-page': '#F8F6F6',
      'bg-alt': '#EEEBEA',
      border: '#DEDADA',
      'border-strong': '#938E8D',
      'text-secondary': '#55504E',
      'text-primary': '#231C1B',
    },
  },
  {
    id: 'bordo',
    name: 'Bordó y dorado',
    description: 'Clásica y tradicional, de estudio con trayectoria.',
    families: ['rojos', 'violetas'],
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
    id: 'naranja',
    name: 'Naranja y grafito',
    description: 'Activa y cercana: naranja sobre gris oscuro.',
    families: ['naranjas', 'neutros'],
    colors: {
      'primary-900': '#101318',
      'primary-700': '#1A1E23',
      'primary-600': '#272B31',
      'primary-100': '#EEEFF1',
      'secondary-700': '#9A3200',
      'secondary-600': '#BF440E',
      'secondary-500': '#D95C2E',
      'secondary-100': '#FEEDE7',
      'accent-600': '#F5A524',
      'accent-100': '#FFF0E0',
      'bg-page': '#F8F6F5',
      'bg-alt': '#EEEBE9',
      border: '#DEDAD8',
      'border-strong': '#938E8B',
      'text-secondary': '#56504C',
      'text-primary': '#231D18',
    },
  },
  {
    id: 'noche-naranja',
    name: 'Azul noche y naranja',
    description: 'Enérgica y cálida, con contraste de complementarios.',
    families: ['naranjas', 'azules'],
    colors: {
      'primary-900': '#030D21',
      'primary-700': '#09172E',
      'primary-600': '#14243F',
      'primary-100': '#EBF0F9',
      'secondary-700': '#903601',
      'secondary-600': '#B64600',
      'secondary-500': '#D05E27',
      'secondary-100': '#FFEFE8',
      'accent-600': '#E2B04A',
      'accent-100': '#FBF3E0',
      'bg-page': '#F5F7F9',
      'bg-alt': '#E9ECEF',
      border: '#D8DCE0',
      'border-strong': '#888D92',
      'text-secondary': '#4B5056',
      'text-primary': '#191F25',
    },
  },
  {
    id: 'tierra',
    name: 'Chocolate y caramelo',
    description: 'Cálida y artesanal, como la madera.',
    families: ['naranjas'],
    colors: {
      'primary-900': '#1F0F06',
      'primary-700': '#2B190E',
      'primary-600': '#3A2619',
      'primary-100': '#F4EEE9',
      'secondary-700': '#763D14',
      'secondary-600': '#92542A',
      'secondary-500': '#AA6A40',
      'secondary-100': '#FEEDE3',
      'accent-600': '#D9A55E',
      'accent-100': '#FEF1DF',
      'bg-page': '#F9F6F3',
      'bg-alt': '#F0EBE6',
      border: '#E0DAD5',
      'border-strong': '#968E86',
      'text-secondary': '#584F47',
      'text-primary': '#261C12',
    },
  },
  {
    id: 'violeta',
    name: 'Violeta y dorado',
    description: 'Distinguida y creativa.',
    families: ['violetas'],
    colors: {
      'primary-900': '#17062E',
      'primary-700': '#210F3D',
      'primary-600': '#2F1C4F',
      'primary-100': '#F0ECFD',
      'secondary-700': '#5313A3',
      'secondary-600': '#6A31C4',
      'secondary-500': '#7F4BDE',
      'secondary-100': '#F2EFFF',
      'accent-600': '#E6B651',
      'accent-100': '#FDF1DB',
      'bg-page': '#F7F6F9',
      'bg-alt': '#ECEBF0',
      border: '#DBDAE0',
      'border-strong': '#8F8E95',
      'text-secondary': '#515058',
      'text-primary': '#1F1C26',
    },
  },
  {
    id: 'negro-violeta',
    name: 'Negro y violeta',
    description: 'Distinta y con carácter: violeta intenso sobre negro.',
    families: ['violetas', 'neutros'],
    colors: {
      'primary-900': '#040404',
      'primary-700': '#0B0B0B',
      'primary-600': '#171717',
      'primary-100': '#F0F0F0',
      'secondary-700': '#5313A3',
      'secondary-600': '#6A31C4',
      'secondary-500': '#7F4BDE',
      'secondary-100': '#F3F0FF',
      'accent-600': '#E2B04A',
      'accent-100': '#FBF3E0',
      'bg-page': '#F7F7F6',
      'bg-alt': '#ECEBEA',
      border: '#DCDBDA',
      'border-strong': '#8D8C8A',
      'text-secondary': '#514F4D',
      'text-primary': '#201E1B',
    },
  },
  {
    id: 'fucsia',
    name: 'Fucsia y grafito',
    description: 'Audaz y moderna, para marcas fucsia o rosas.',
    families: ['violetas', 'rojos'],
    colors: {
      'primary-900': '#120F18',
      'primary-700': '#1D1923',
      'primary-600': '#2A2631',
      'primary-100': '#F0EEF2',
      'secondary-700': '#8F0146',
      'secondary-600': '#B3185C',
      'secondary-500': '#CD3871',
      'secondary-100': '#FFEBF0',
      'accent-600': '#F09BC2',
      'accent-100': '#FEEEF4',
      'bg-page': '#F8F6F8',
      'bg-alt': '#EEEAED',
      border: '#DEDADD',
      'border-strong': '#938D92',
      'text-secondary': '#554F54',
      'text-primary': '#221B22',
    },
  },
  {
    id: 'noche-fucsia',
    name: 'Azul noche y fucsia',
    description: 'Audaz y moderna, para marcas que se animan.',
    families: ['violetas', 'rojos'],
    colors: {
      'primary-900': '#030D21',
      'primary-700': '#09172E',
      'primary-600': '#14243F',
      'primary-100': '#EBF0F9',
      'secondary-700': '#9C0346',
      'secondary-600': '#C2185B',
      'secondary-500': '#DD3A70',
      'secondary-100': '#FEEEF1',
      'accent-600': '#E2B04A',
      'accent-100': '#FBF3E0',
      'bg-page': '#F5F7F9',
      'bg-alt': '#E9ECEF',
      border: '#D8DCE0',
      'border-strong': '#888D92',
      'text-secondary': '#4B5056',
      'text-primary': '#191F25',
    },
  },
  {
    id: 'ciruela',
    name: 'Ciruela y rosa',
    description: 'Delicada y cálida, con detalles rosados.',
    families: ['violetas'],
    colors: {
      'primary-900': '#260D20',
      'primary-700': '#33172B',
      'primary-600': '#43233A',
      'primary-100': '#F6EBF3',
      'secondary-700': '#812847',
      'secondary-600': '#9F3F5E',
      'secondary-500': '#B85573',
      'secondary-100': '#FFEBF0',
      'accent-600': '#E7B0A1',
      'accent-100': '#FEEFEB',
      'bg-page': '#F9F5F7',
      'bg-alt': '#F0EAEC',
      border: '#E0D9DC',
      'border-strong': '#968C90',
      'text-secondary': '#584E52',
      'text-primary': '#261A1F',
    },
  },
];

export function isSitePaletteId(value: unknown): value is SitePaletteId {
  return typeof value === 'string' && SITE_PALETTES.some((p) => p.id === value);
}

/** Una paleta armada o una de color propio: lo que se puede guardar. */
export function isValidSitePaletteId(value: unknown): boolean {
  return isSitePaletteId(value) || isBrandPaletteId(value);
}

/** La paleta pedida (armada o de color propio), o la de siempre si el valor no existe (dato viejo, vacío o mal escrito). */
export function getSitePalette(id: string | null | undefined): SitePalette {
  return (
    SITE_PALETTES.find((p) => p.id === id) ??
    brandPaletteFromId(id) ??
    SITE_PALETTES.find((p) => p.id === DEFAULT_SITE_PALETTE) ??
    (SITE_PALETTES[0] as SitePalette)
  );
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

/* ---- Sugerencias según los colores del logo ------------------------------
   Se compara en OKLab (distancia ≈ diferencia que ve el ojo). La claridad
   pesa la mitad: el botón de una paleta suele ser una versión más oscura
   del color del logo y eso igual "combina". Los colores con tinte pesan el
   doble que los grises: en un logo con letras negras y un isotipo rojo, lo
   que define la marca es el rojo. */

/** Un color del logo y cuánto ocupa (0-1). */
export interface LogoColor {
  hex: string;
  weight: number;
}

const CHROMATIC = 0.035;

function distance(x: Lab, y: Lab) {
  return Math.hypot((x[0] - y[0]) * 0.5, x[1] - y[1], x[2] - y[2]);
}

/**
 * Las paletas que mejor combinan con los colores de un logo, de mejor a peor.
 * Para cada color del logo busca el más parecido entre los de la paleta que se
 * ven (marca, botón, detalle); si el logo es todo gris o negro, sólo cuentan las
 * paletas neutras.
 */
export function suggestSitePalettes(logo: readonly LogoColor[], count = 3): SitePalette[] {
  const colors = logo
    .filter((c) => c.weight > 0 && /^#[0-9a-f]{6}$/i.test(c.hex))
    .map((c) => {
      const lab = hexToOklab(c.hex);
      const chromatic = Math.hypot(lab[1], lab[2]) >= CHROMATIC;
      return { lab, chromatic, weight: c.weight * (chromatic ? 2 : 1) };
    });
  if (!colors.length) return [];
  const anyChromatic = colors.some((c) => c.chromatic);
  const total = colors.reduce((s, c) => s + c.weight, 0);

  const scored = SITE_PALETTES.filter((p) => anyChromatic || p.families.includes('neutros')).map((p) => {
    // El detalle se ve poco (estrellas, una línea): pesa menos que la marca y el botón.
    const keys: [Lab, number][] = [
      [hexToOklab(p.colors['primary-600']), 1],
      [hexToOklab(p.colors['secondary-600']), 1],
      [hexToOklab(p.colors['secondary-500']), 1],
      [hexToOklab(p.colors['accent-600']), 1.35],
    ];
    const score = colors.reduce((s, c) => s + (c.weight / total) * Math.min(...keys.map(([k, f]) => distance(c.lab, k) * f)), 0);
    return { p, score };
  });
  return scored
    .sort((a, b) => a.score - b.score)
    .slice(0, count)
    .map((s) => s.p);
}
