// Vista previa para compartir (Editor de página › botón del ojo).
//
// El panel guarda una «foto» de los cambios sin publicar del editor (tabla `site_previews`) y el sitio público la
// aplica ENCIMA de lo publicado mientras alguien mira con el enlace de vista previa. Este archivo es el idioma común:
// el panel la arma con este formato y el sitio la lee con `parseSitePreviewSnapshot` (que descarta cualquier cosa
// rara en vez de confiar en lo que llega de la base).
//
// Son parches, no la página entera: sólo viaja lo que se cambió.

export const SITE_PREVIEW_VERSION = 1;

/** Texto o imagen de una sección (`image` es el path de Storage; `null` = sin imagen). */
export interface SitePreviewSectionPatch {
  title?: string | null;
  subtitle?: string | null;
  text?: string | null;
  image?: string | null;
}

/** Barra de confianza / ¿Por qué elegirnos?: lo mismo que guarda el borrador del editor. */
export interface SitePreviewListPatch {
  creates: Array<{ id: string } & Record<string, string>>;
  updates: Record<string, Record<string, string>>;
  deletes: string[];
  order: string[] | null;
}

export type SitePreviewListKey = 'home_trust_items' | 'home_why_us_items';

export interface SitePreviewTestimonialPatch {
  name?: string;
  role?: string | null;
  content?: string;
  rating?: number | null;
  /** Path de Storage de la foto; `null` = sin foto. */
  photo?: string | null;
}

export interface SitePreviewSnapshot {
  v: typeof SITE_PREVIEW_VERSION;
  /** Clave `página/sección` (ej. `home/hero`, `institucional/historia`). */
  sections: Record<string, SitePreviewSectionPatch>;
  /** Clave `página/sección` → se muestra sí/no. */
  visibility: Record<string, boolean>;
  lists: Partial<Record<SitePreviewListKey, SitePreviewListPatch>>;
  /** Id del testimonio → cambios. */
  testimonials: Record<string, SitePreviewTestimonialPatch>;
  /** Id de la propiedad → destacada sí/no (sólo las que cambiaron). */
  featured: Record<string, boolean>;
  /** Notas elegidas para el inicio: el orden nuevo y las que estaban antes. */
  blogPicks: { order: string[]; previous: string[] } | null;
  theme: { palette: string | null; style: string | null };
}

export function sitePreviewKey(page: string, section: string): string {
  return `${page}/${section}`;
}

export function emptySitePreviewSnapshot(): SitePreviewSnapshot {
  return {
    v: SITE_PREVIEW_VERSION,
    sections: {},
    visibility: {},
    lists: {},
    testimonials: {},
    featured: {},
    blogPicks: null,
    theme: { palette: null, style: null },
  };
}

/* ---------------------------- Lectura segura ---------------------------- */

type Obj = Record<string, unknown>;

const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const isStrOrNull = (v: unknown): v is string | null => v === null || typeof v === 'string';
const strArray = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);

function strRecord(v: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!isObj(v)) return out;
  for (const [k, val] of Object.entries(v)) if (typeof val === 'string') out[k] = val;
  return out;
}

function parseSection(v: unknown): SitePreviewSectionPatch | null {
  if (!isObj(v)) return null;
  const out: SitePreviewSectionPatch = {};
  for (const field of ['title', 'subtitle', 'text', 'image'] as const) {
    if (field in v && isStrOrNull(v[field])) out[field] = v[field] as string | null;
  }
  return out;
}

function parseList(v: unknown): SitePreviewListPatch | null {
  if (!isObj(v)) return null;
  const creates = Array.isArray(v.creates)
    ? v.creates
        .filter(isObj)
        .map((c) => strRecord(c))
        .filter((c): c is { id: string } & Record<string, string> => typeof c.id === 'string')
    : [];
  const updates: Record<string, Record<string, string>> = {};
  if (isObj(v.updates)) for (const [id, values] of Object.entries(v.updates)) updates[id] = strRecord(values);
  return { creates, updates, deletes: strArray(v.deletes), order: Array.isArray(v.order) ? strArray(v.order) : null };
}

function parseTestimonial(v: unknown): SitePreviewTestimonialPatch | null {
  if (!isObj(v)) return null;
  const out: SitePreviewTestimonialPatch = {};
  if (typeof v.name === 'string') out.name = v.name;
  if ('role' in v && isStrOrNull(v.role)) out.role = v.role;
  if (typeof v.content === 'string') out.content = v.content;
  if ('rating' in v && (v.rating === null || (typeof v.rating === 'number' && Number.isFinite(v.rating)))) out.rating = v.rating;
  if ('photo' in v && isStrOrNull(v.photo)) out.photo = v.photo;
  return out;
}

/** Lo que llega de la base, ya validado. `null` si no es una vista previa que este sitio sepa leer. */
export function parseSitePreviewSnapshot(raw: unknown): SitePreviewSnapshot | null {
  if (!isObj(raw) || raw.v !== SITE_PREVIEW_VERSION) return null;
  const snap = emptySitePreviewSnapshot();

  if (isObj(raw.sections)) {
    for (const [key, value] of Object.entries(raw.sections)) {
      const patch = parseSection(value);
      if (patch) snap.sections[key] = patch;
    }
  }
  if (isObj(raw.visibility)) {
    for (const [key, value] of Object.entries(raw.visibility)) if (typeof value === 'boolean') snap.visibility[key] = value;
  }
  if (isObj(raw.lists)) {
    for (const key of ['home_trust_items', 'home_why_us_items'] as const) {
      const patch = parseList(raw.lists[key]);
      if (patch) snap.lists[key] = patch;
    }
  }
  if (isObj(raw.testimonials)) {
    for (const [id, value] of Object.entries(raw.testimonials)) {
      const patch = parseTestimonial(value);
      if (patch) snap.testimonials[id] = patch;
    }
  }
  if (isObj(raw.featured)) {
    for (const [id, value] of Object.entries(raw.featured)) if (typeof value === 'boolean') snap.featured[id] = value;
  }
  if (isObj(raw.blogPicks)) {
    snap.blogPicks = { order: strArray(raw.blogPicks.order), previous: strArray(raw.blogPicks.previous) };
  }
  if (isObj(raw.theme)) {
    snap.theme = {
      palette: typeof raw.theme.palette === 'string' ? raw.theme.palette : null,
      style: typeof raw.theme.style === 'string' ? raw.theme.style : null,
    };
  }
  return snap;
}

/* ------------------------------- Aplicar -------------------------------- */

/** Mismo resultado que el borrador del editor: se borran, se cambian, se agregan los nuevos y se reordena. */
export function applySitePreviewList<T extends { id: string }>(base: T[], patch: SitePreviewListPatch | undefined): T[] {
  if (!patch) return base;
  const deletes = new Set(patch.deletes);
  const fromBase = base
    .filter((item) => !deletes.has(item.id))
    .map((item) => (patch.updates[item.id] ? ({ ...item, ...patch.updates[item.id] } as T) : item));
  let combined = [...fromBase, ...(patch.creates as unknown as T[])];
  if (patch.order) {
    const byId = new Map(combined.map((item) => [item.id, item]));
    const ordered = patch.order.map((id) => byId.get(id)).filter((item): item is T => !!item);
    const inOrder = new Set(patch.order);
    combined = [...ordered, ...combined.filter((item) => !inOrder.has(item.id))];
  }
  return combined;
}

/** Posición en el inicio de una nota de blog con las notas elegidas de la vista previa (`undefined` = la de siempre). */
export function sitePreviewBlogPosition(
  picks: SitePreviewSnapshot['blogPicks'],
  postId: string
): number | null | undefined {
  if (!picks) return undefined;
  const index = picks.order.indexOf(postId);
  if (index >= 0) return index + 1;
  if (picks.previous.includes(postId)) return null;
  return undefined;
}
