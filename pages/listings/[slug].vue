<script setup lang="ts">
const route = useRoute()
const { getBySlug, getSimilar } = useListings()

const listing = computed(() => getBySlug(route.params.slug as string))
const similar = computed(() => listing.value ? getSimilar(listing.value) : [])

if (!listing.value) {
  throw createError({ statusCode: 404, statusMessage: 'Listing not found' })
}

useHead({
  title: `${listing.value.name} | Jordan Halstead`,
  meta: [
    { name: 'description', content: listing.value.description.slice(0, 160) },
    { property: 'og:title', content: `${listing.value.name} | Jordan Halstead` },
    { property: 'og:description', content: listing.value.description.slice(0, 160) },
    { property: 'og:image', content: listing.value.image },
  ],
})
</script>

<template>
  <div v-if="listing">
    <ListingHero :listing="listing" />
    <ListingDetails :listing="listing" />
    <ListingGallery :listing="listing" />
    <ListingNeighborhood :listing="listing" />
    <ListingAgent :listing="listing" />
    <ListingSimilar :listings="similar" />
    <CtaSection />
  </div>
</template>
