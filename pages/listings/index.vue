<script setup lang="ts">
useHead({
  title: 'Portfolio - Jordan Halstead | Houston Luxury Real Estate',
  meta: [
    { name: 'description', content: 'Explore Jordan Halstead\'s proven track record of luxury property sales in Houston — from estates to modern masterpieces.' },
    { property: 'og:title', content: 'Portfolio - Jordan Halstead | Houston Luxury Real Estate' },
    { property: 'og:description', content: 'Explore Jordan Halstead\'s proven track record of luxury property sales in Houston.' },
  ],
})
</script>

<template>
  <div>
    <ListingsHero />
    <ListingsGrid />
    <ListingsSpotlight />
    <ListingsProcess />
    <CtaSection />
  </div>
</template>
