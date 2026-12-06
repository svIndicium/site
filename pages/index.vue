<script setup lang="ts">
const homeData = useAsyncData('home', () => queryCollection('home').first());

usePageSeo(() => homeData.data.value?.title, {
  description: () => homeData.data.value?.description,
  ogTitle: () => homeData.data.value?.seo?.title,
  ogDescription: () => homeData.data.value?.seo?.ogDescription,
});

const { data: home } = await homeData;

// The homepage content renders ::home-partners (MDC), which cannot await Nuxt
// composables itself — pre-resolve the same keys here so the marquee is in the
// prerendered HTML instead of appearing after hydration.
await prefetchPartners();
</script>

<template>
  <ContentRenderer v-if="home" :value="home" />
</template>
