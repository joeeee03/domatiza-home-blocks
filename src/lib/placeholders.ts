/**
 * Imagen para una propiedad (o una nota del blog) que todavía no tiene fotos: un gris neutro con el dibujo de una casa,
 * que queda bien con cualquier paleta. Va como `data:` URL para que sirva igual en el sitio público y en el canvas del
 * panel, sin depender de un archivo en la carpeta `public` de cada uno (`next/image` no optimiza los `data:`, no hace
 * falta: pesa menos de 1 KB).
 */
const PLACEHOLDER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEF0F2"/><stop offset="1" stop-color="#DCE0E4"/></linearGradient></defs>
<rect width="800" height="600" fill="url(#g)"/>
<g fill="none" stroke="#A3ACB4" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" transform="translate(320 215)">
<path d="M10 78 80 18l70 60"/><path d="M28 64v86h104V64"/><path d="M66 150v-44h28v44"/><path d="M114 32V8h18v40"/>
</g>
</svg>`;

export const PROPERTY_PLACEHOLDER_SRC = `data:image/svg+xml,${encodeURIComponent(PLACEHOLDER_SVG)}`;
