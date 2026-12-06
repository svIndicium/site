/**
 * Load page metadata from the `pageMeta` collection and apply it to the page.
 *
 * Use this for pages that do not have a content document of their own. Pages
 * with a content document (home, about, contact, links, partners) read their
 * metadata from that document instead.
 *
 * The composable starts the query during setup and registers the metadata
 * immediately. Nuxt resolves pending async data before rendering the SSR page;
 * the getters keep the metadata reactive on client-side navigation.
 */
export const usePageMetaSeo = (key: string, fallbackTitle = '') => {
  const pageMeta = useAsyncData(`page-meta-${key}`, () =>
    queryCollection('pageMeta').where('stem', '=', `page-meta/${key}`).first(),
  );

  usePageSeo(() => pageMeta.data.value?.title || fallbackTitle, {
    description: () => pageMeta.data.value?.description,
    ogTitle: () => pageMeta.data.value?.seo?.title,
    ogDescription: () => pageMeta.data.value?.seo?.ogDescription,
  });

  return pageMeta;
};
