/**
 * Estilo del sitio público (columna `company_info.site_style`, se elige en ADMIN › Sitio web › Estilo).
 *
 *   · «moderno»: el de siempre. Esquinas redondeadas, sombras suaves, letra de títulos amable.
 *   · «clasico»: inmobiliaria tradicional premium, como un catálogo impreso. Papel marfil, esquinas rectas, filetes
 *     finos en vez de sombras, títulos en serif de alto contraste (Playfair Display), rótulos en mayúsculas
 *     espaciadas, ornamentos y numeración romana.
 *
 * El estilo NO cambia la estructura ni los textos: es una capa de CSS (`styles/31-estilo-clasico.css`) que se activa
 * con `data-estilo="clasico"` en `<html>` (sitio público) o en `.canvas-root` (lienzo del Editor de página). Los
 * colores de la marca siguen saliendo de la paleta elegida (sólo los neutros se vuelven cálidos).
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
  description: 'Esquinas redondeadas, sombras suaves y una letra de títulos amable. Cercano y actual.',
};

export const SITE_STYLES: SiteStyle[] = [
  MODERNO,
  {
    id: 'clasico',
    name: 'Clásico',
    description:
      'Papel marfil, títulos en serif, filetes finos y fotos con marco, como un catálogo de inmobiliaria tradicional de alta gama.',
  },
];

export function isValidSiteStyleId(value: unknown): value is SiteStyleId {
  return value === 'moderno' || value === 'clasico';
}

export function getSiteStyle(value: unknown): SiteStyle {
  const id = isValidSiteStyleId(value) ? value : DEFAULT_SITE_STYLE;
  return SITE_STYLES.find((s) => s.id === id) ?? MODERNO;
}
