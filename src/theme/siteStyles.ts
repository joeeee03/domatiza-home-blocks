/**
 * Estilo del sitio público (columna `company_info.site_style`, se elige en ADMIN › Sitio web › Estilo).
 *
 *   · «moderno»: el de siempre. Esquinas redondeadas, sombras suaves, títulos en Plus Jakarta Sans (sin serifas).
 *   · «clasico»: inmobiliaria de lujo sobria (Sotheby's, Christie's). Fondo piedra clara con paneles blancos rectos y
 *     sombra corta, títulos en serif de alto contraste (Playfair Display), rótulos en mayúsculas espaciadas y fotos a
 *     sangre. Sin adornos de época: clásico de hoy, no antiguo.
 *
 * El estilo NO cambia la estructura ni los textos: es una capa de CSS (`styles/31-estilo-clasico.css`) que se activa
 * con `data-estilo="clasico"` en `<html>` (sitio público) o en `.canvas-root` (lienzo del Editor de página). Los
 * colores de la marca siguen saliendo de la paleta elegida.
 */
export type SiteStyleId = 'moderno' | 'clasico';

export interface SiteStyle {
  id: SiteStyleId;
  name: string;
  description: string;
}

export const DEFAULT_SITE_STYLE: SiteStyleId = 'moderno';

const MODERNO: SiteStyle = {
  id: 'moderno',
  name: 'Moderno',
  description: 'Esquinas redondeadas, sombras suaves y títulos en una letra limpia, sin serifas. Cercano y actual.',
};

export const SITE_STYLES: SiteStyle[] = [
  MODERNO,
  {
    id: 'clasico',
    name: 'Clásico',
    description:
      'Esquinas rectas, títulos en serif y paneles blancos sobre un fondo piedra, como las inmobiliarias de lujo internacionales.',
  },
];

export function isValidSiteStyleId(value: unknown): value is SiteStyleId {
  return value === 'moderno' || value === 'clasico';
}

export function getSiteStyle(value: unknown): SiteStyle {
  const id = isValidSiteStyleId(value) ? value : DEFAULT_SITE_STYLE;
  return SITE_STYLES.find((s) => s.id === id) ?? MODERNO;
}
