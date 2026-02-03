<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const is404 = computed(() => props.error.statusCode === 404)

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="min-h-screen bg-realty-cream flex items-center justify-center px-6">
    <div class="text-center max-w-lg">
      <span class="text-8xl md:text-9xl font-display text-realty-gold block mb-4">
        {{ error.statusCode }}
      </span>

      <h1 class="text-3xl md:text-4xl font-display text-realty-dark mb-4">
        <template v-if="is404">
          Page Not Found
        </template>
        <template v-else>
          Something Went Wrong
        </template>
      </h1>

      <p class="text-realty-muted text-lg mb-10">
        <template v-if="is404">
          This property listing doesn't exist. Let's get you back to browsing.
        </template>
        <template v-else>
          Something went wrong. Please try again or return home.
        </template>
      </p>

      <button
        @click="handleError"
        class="btn-glow text-white px-8 py-4 rounded-full font-semibold inline-flex items-center gap-3"
      >
        Back to Home
        <IconArrowRight />
      </button>
    </div>
  </div>
</template>
