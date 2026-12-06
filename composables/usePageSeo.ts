import type { MaybeRefOrGetter } from 'vue';

/** A string, ref, or getter so content-driven values stay reactive. */
type SeoText = MaybeRefOrGetter<string | undefined>;

interface PageSeoOptions {
  /** Optional OpenGraph title override for `og:title`; `<title>` always uses the page title. */
  ogTitle?: SeoText;
  /** Value for `<meta name="description">`. */
  description?: SeoText;
  /** Value for `og:description`; falls back to `description` when unset. */
  ogDescription?: SeoText;
}

/**
 * Set a page's title, description, canonical URL, and OpenGraph equivalents.
 *
 * `<title>` always uses the page title and the global title template. An
 * optional `seo.title` overrides only `og:title`, so social previews can use a
 * different title while the browser/search title stays the page title.
 * `og:description` falls back to `description`, so pages with only one
 * description do not need to pass it twice.
 */
export const usePageSeo = (title: SeoText, options: PageSeoOptions = {}) => {
  const route = useRoute();
  const config = useRuntimeConfig();
  const siteUrl = String(config.public.siteUrl || 'https://svindicium.nl').replace(/\/+$/, '');
  const canonicalUrl = computed(() => {
    // Page files are capitalised, but the public URLs are lowercase (navigation,
    // footer, links). Canonicalise both variants to the lowercase URL.
    const path = route.path === '/' ? '/' : route.path.replace(/\/+$/, '').toLowerCase();
    return `${siteUrl}${path}`;
  });

  const hasDescription = options.description !== undefined || options.ogDescription !== undefined;

  useSeoMeta({
    title,
    ogTitle: () => toValue(options.ogTitle) || toValue(title),
    ogUrl: canonicalUrl,
    ...(options.description !== undefined && { description: options.description }),
    ...(hasDescription && {
      ogDescription: () => toValue(options.ogDescription) || toValue(options.description),
    }),
  });

  useHead(() => ({
    link: [{ rel: 'canonical', href: canonicalUrl.value }],
  }));
};
