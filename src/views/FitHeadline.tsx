'use client';

import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';

/**
 * Título del banner del mismo ancho que la tarjeta del buscador (en PC).
 *
 * El ancho de cada renglón depende de cuánto texto tenga el título (lo escribe cada inmobiliaria), así que ningún
 * tamaño fijo de CSS lo logra: con uno quedan renglones cortos y con uno apenas mayor el título salta a tres renglones.
 * Este envoltorio mide el título ya dibujado (con `text-wrap: balance`, los renglones salen parejos) y le ajusta el
 * tamaño de letra para que el renglón más largo llegue justo al ancho disponible, que es el de la tarjeta.
 *
 * - Sólo desde `MIN_WIDTH` (PC y tablet): en el celular manda el CSS (un título contenido, ver 29-refinamiento.css).
 * - Vuelve a medir al cambiar de estilo (Moderno ↔ Clásico cambian la letra): si no, Clásico quedaba con el tamaño
 *   calculado para Moderno.
 * - Respeta un mínimo (80 % del tamaño del CSS) y un máximo fijo (`MAX_PX`), para que un título muy largo no quede
 *   diminuto ni uno muy corto gigante.
 * - Vuelve a medir si cambia el ancho, cuando cambia el texto (en el editor, al terminar de escribir: no mientras se
 *   escribe, para que la letra no salte con cada tecla) o cuando terminan de cargar las fuentes.
 * - Mide sólo el texto del título: la etiqueta y los botones que el editor muestra adentro al pasar el cursor
 *   (`[data-hb-overlay]`) no cuentan ni disparan un reajuste. Antes sí, y la letra se agrandaba y achicaba al pasar el
 *   mouse.
 * - El cálculo arranca siempre del tamaño del CSS, así que da el mismo resultado cada vez (no se va corriendo).
 * - Sin medición posible (servidor, tests sin layout) no hace nada: queda el tamaño del CSS.
 */
const MIN_WIDTH = 560;
const MIN_SCALE = 0.8;
/** Techo fijo: relativo al CSS quedaba bajo en anchos medianos (tablet, editor con la barra abierta) y no llenaba. */
const MAX_PX = 76;

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const OVERLAY = '[data-hb-overlay]';

/** Rectángulos del texto propio del título (sin la etiqueta ni los botones del editor). */
function textRects(el: HTMLElement): DOMRect[] {
  const doc = el.ownerDocument;
  const range = doc.createRange();
  if (typeof range.getClientRects !== 'function') return [];
  const walker = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const rects: DOMRect[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim() || node.parentElement?.closest(OVERLAY)) continue;
    range.selectNodeContents(node);
    rects.push(...Array.from(range.getClientRects()));
  }
  return rects;
}

function widestLine(el: HTMLElement): number {
  const byLine = new Map<number, [number, number]>();
  for (const r of textRects(el)) {
    if (r.width === 0) continue;
    const key = Math.round(r.top);
    const cur = byLine.get(key);
    byLine.set(key, cur ? [Math.min(cur[0], r.left), Math.max(cur[1], r.right)] : [r.left, r.right]);
  }
  let widest = 0;
  for (const [left, right] of byLine.values()) widest = Math.max(widest, right - left);
  return widest;
}

function fit(el: HTMLElement) {
  if (el.classList.contains('hb-editing')) return; // escribiendo: se ajusta al terminar
  el.style.fontSize = '';
  const target = el.clientWidth;
  if (target < MIN_WIDTH) return;
  const base = parseFloat(getComputedStyle(el).fontSize);
  if (!base || !widestLine(el)) return;
  const min = base * MIN_SCALE;
  const max = Math.max(base, MAX_PX);
  let size = base;
  // El ancho crece en proporción a la letra mientras no cambien los cortes de renglón; si cambian, se corrige en la
  // vuelta siguiente. Tres o cuatro vueltas alcanzan.
  for (let i = 0; i < 5; i++) {
    const width = widestLine(el);
    if (!width) return;
    const next = Math.min(max, Math.max(min, size * (target / width)));
    if (Math.abs(next - size) < 0.25) break;
    size = next;
    el.style.fontSize = `${size}px`;
  }
  // Nunca más ancho que la tarjeta: si quedó apenas pasado, achica hasta entrar.
  for (let i = 0; i < 8 && widestLine(el) > target + 0.5 && size > min; i++) {
    size = Math.max(min, size * 0.985);
    el.style.fontSize = `${size}px`;
  }
}

export function FitHeadline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const wrapper = ref.current;
    if (!wrapper || typeof ResizeObserver === 'undefined') return;
    const headline = () => wrapper.querySelector<HTMLElement>('h1');
    let frame = 0;
    let lastWidth = -1;
    const run = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = headline();
        if (el) fit(el);
      });
    };
    const el = headline();
    if (el) fit(el);

    const resize = new ResizeObserver((entries) => {
      const width = Math.round(entries[0]?.contentRect.width ?? 0);
      if (width === lastWidth) return; // cambiar la letra cambia el alto, no el ancho: sin vueltas infinitas
      lastWidth = width;
      run();
    });
    resize.observe(wrapper);
    // Sólo cambios del texto o la salida del modo edición; lo que el editor agrega o saca al pasar el cursor
    // (`[data-hb-overlay]`) no cuenta.
    const isOverlay = (node: Node) =>
      node instanceof Element ? node.matches(OVERLAY) || !!node.closest(OVERLAY) : !!node.parentElement?.closest(OVERLAY);
    let wasEditing = false;
    const mutations = new MutationObserver((records) => {
      const el = headline();
      const editing = !!el?.classList.contains('hb-editing');
      const leftEditing = wasEditing && !editing;
      wasEditing = editing;
      if (editing) return;
      const textChanged = records.some((r) => {
        if (r.type === 'characterData') return !isOverlay(r.target);
        if (r.type === 'childList') return [...r.addedNodes, ...r.removedNodes].some((n) => !isOverlay(n));
        return false;
      });
      if (leftEditing || textChanged) run();
    });
    mutations.observe(wrapper, {
      characterData: true,
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class'],
    });
    // El estilo del sitio vive en `data-estilo` del lienzo (editor) o de <html> (sitio público).
    const styleRoot = wrapper.closest('.canvas-root') ?? wrapper.ownerDocument.documentElement;
    const styleChange = new MutationObserver(run);
    styleChange.observe(styleRoot, { attributes: true, attributeFilter: ['data-estilo'] });
    const fonts = wrapper.ownerDocument.fonts;
    let alive = true;
    fonts?.ready.then(() => alive && run());
    fonts?.addEventListener?.('loadingdone', run);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      mutations.disconnect();
      styleChange.disconnect();
      fonts?.removeEventListener?.('loadingdone', run);
      const current = headline();
      if (current) current.style.fontSize = '';
    };
  }, []);

  return (
    <div ref={ref} className="hero-title-fit">
      {children}
    </div>
  );
}
