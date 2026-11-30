/**
 * Artículos de Julio (escritos en Medium) publicados también en el sitio, en /articulos/.
 *
 * Fuente: el feed RSS de Medium (solo trae los 10 más recientes) + el archivo
 * `@/data/medium-articles.json`, que solo crece. Así, cuando un artículo sale del feed
 * sigue teniendo su página, y su URL (slug) no cambia nunca: Medium apunta a ella
 * con el enlace canónico. Actualiza el archivo con `pnpm sync:medium` y haz commit.
 */
import archive from "@/data/medium-articles.json";
import { site } from "@/config/site";
import { fetchFeed, parseFeed, mergeArchive, type Article } from "@/lib/medium-feed";
import { correcciones } from "@/data/correcciones";

export type { Article };

/** Cuántos artículos se destacan en la landing (y se describen en los datos estructurados). */
export const ARTICLES_SHOWN = 4;

/** Ruta del artículo en el sitio */
export const articlePath = (a: Pick<Article, "slug">) => `/articulos/${a.slug}/`;

const SP = "[\\s\\u200a\\u00a0]*";

/**
 * Rayas de inciso a la española: «texto —inciso— texto» (Medium escribe «texto — inciso — texto»).
 * Se emparejan dentro de cada párrafo; una raya sin pareja abre un inciso que llega al final de la frase.
 */
function rayas(block: string): string {
  let open = false;
  return block.replace(new RegExp(`${SP}—${SP}`, "g"), (m: string, i: number, s: string) => {
    open = !open;
    const after = s[i + m.length] ?? "";
    if (open) return (i === 0 || /[(>]/.test(s[i - 1]) ? "" : " ") + "—";
    return "—" + (/[\p{L}\p{N}“«¿¡(]/u.test(after) ? " " : "");
  });
}

/**
 * Ortotipografía común a todos los artículos (Medium usa convenciones del inglés):
 * rayas de inciso, punto después de las comillas de cierre (RAE) y jerarquía de títulos
 * (si el artículo no tiene H2, sus H3 pasan a H2 para no saltar niveles bajo el H1).
 */
function ortotipografia(html: string): string {
  html = html.replace(/<(p|li|blockquote|h[2-4])>([\s\S]*?)<\/\1>/g, (_, tag, inner) => `<${tag}>${rayas(inner)}</${tag}>`);
  html = html.replace(/(?<!\.)\.”/g, "”.").replace(/(?<!\.)\.(<\/(?:em|strong)>)”/g, "$1”.");
  if (!html.includes("<h2") && html.includes("<h3")) {
    html = html.replace(/<(\/?)h3>/g, "<$1h2>").replace(/<(\/?)h4>/g, "<$1h3>");
  }
  return html;
}

/** Aplica las correcciones ortográficas de @/data/correcciones (avisa de las que ya no hacen falta). */
function corregir(a: Article): Article {
  const c = correcciones[a.id];
  let html = a.html.normalize("NFC");
  let excerpt = a.excerpt.normalize("NFC");
  for (const [from, to] of c?.replace ?? []) {
    const f = from.normalize("NFC");
    if (!html.includes(f)) console.warn(`[medium] Corrección sin efecto en "${a.title}" (¿ya corregida en Medium?): ${from.slice(0, 50)}`);
    html = html.replaceAll(f, to);
    excerpt = excerpt.replaceAll(f, to);
  }
  return { ...a, title: c?.title ?? a.title, html: ortotipografia(html), excerpt: rayas(excerpt).replace(/(?<!\.)\.”/g, "”.") };
}

let cache: Promise<Article[]> | undefined;

export function getArticles(): Promise<Article[]> {
  cache ??= fetchFeed(site.social.mediumUser)
    .then(parseFeed)
    .catch((err) => {
      console.warn(`[medium] Feed no disponible; se usa solo el archivo local (${err?.message ?? err})`);
      return [] as Article[];
    })
    .then((fresh) => {
      const merged = mergeArchive(archive as Article[], fresh);
      const nuevos = fresh.filter((a) => !(archive as Article[]).some((x) => x.id === a.id));
      if (nuevos.length) {
        console.warn(`[medium] ${nuevos.length} artículo(s) nuevo(s) aún no guardados en el archivo: ejecuta "pnpm sync:medium" y haz commit para fijar su URL.`);
      }
      return merged.map(corregir);
    });
  return cache;
}
