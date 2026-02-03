<script setup lang="ts">
const isScrolled = ref(false)
const isMenuOpen = ref(false)

function closeMenu() {
  isMenuOpen.value = false
}

watch(isMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  const handleScroll = () => {
    isScrolled.value = window.scrollY > 50
  }
  window.addEventListener('scroll', handleScroll)
  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
    document.body.style.overflow = ''
  })
})
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 lg:px-16 transition-all duration-300"
    :class="isScrolled ? 'py-3 md:py-4 bg-realty-cream/95 backdrop-blur-lg shadow-warm-md' : 'py-5 md:py-6'"
  >
    <div class="max-w-7xl mx-auto flex items-center justify-between">
      <!-- Logo -->
      <NuxtLink to="/" class="group">
        <img
          src="/images/logo.png"
          alt="Halstead Realty"
          class="h-8 md:h-9 w-auto transition-all duration-300"
          :class="isScrolled ? 'invert' : ''"
        />
      </NuxtLink>

      <!-- Desktop Nav links -->
      <div
        class="hidden md:flex items-center gap-1 rounded-full px-2 py-1.5 transition-colors bg-realty-dark/90"
      >
        <NuxtLink
          to="/"
          class="text-sm font-medium px-4 py-2 rounded-full transition-colors text-white hover:bg-white/[0.1]"
        >
          Home
        </NuxtLink>
        <NuxtLink
          to="/about"
          class="text-sm font-medium px-4 py-2 rounded-full transition-colors text-white/60 hover:text-white hover:bg-white/[0.1]"
        >
          About
        </NuxtLink>
        <NuxtLink
          to="/listings"
          class="text-sm font-medium px-4 py-2 rounded-full transition-colors text-white/60 hover:text-white hover:bg-white/[0.1]"
        >
          Listings
        </NuxtLink>
        <NuxtLink
          to="/contact"
          class="text-sm font-medium px-4 py-2 rounded-full transition-colors text-white/60 hover:text-white hover:bg-white/[0.1]"
        >
          Contact
        </NuxtLink>
      </div>

      <!-- CTA Button -->
      <NuxtLink
        to="/contact"
        class="hidden md:inline-block text-xs font-bold tracking-wider px-5 md:px-6 py-2.5 md:py-3 rounded-full hover:scale-105 transition-all shadow-warm-md"
        :class="isScrolled ? 'btn-glow text-white' : 'bg-realty-gold text-white hover:bg-realty-gold-deep'"
      >
        BOOK A CALL
      </NuxtLink>

      <!-- Mobile Menu Button -->
      <button
        class="md:hidden p-2 rounded-lg transition-colors text-realty-dark"
        @click="isMenuOpen = !isMenuOpen"
        aria-label="Toggle menu"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            v-if="!isMenuOpen"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
          <path
            v-else
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu Backdrop -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isMenuOpen"
        class="md:hidden fixed inset-0 bg-black/30 z-[-1]"
        @click="closeMenu"
      />
    </Transition>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isMenuOpen"
        class="md:hidden absolute top-full left-0 right-0 bg-realty-cream/98 backdrop-blur-xl border-t border-realty-dark/[0.06] py-6 px-6 shadow-warm-lg"
      >
        <div class="flex flex-col gap-2">
          <NuxtLink
            to="/"
            class="text-realty-dark hover:text-realty-gold transition-colors py-3 text-sm font-medium"
            @click="closeMenu"
          >
            Home
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="text-realty-dark/60 hover:text-realty-dark transition-colors py-3 text-sm font-medium"
            @click="closeMenu"
          >
            About
          </NuxtLink>
          <NuxtLink
            to="/listings"
            class="text-realty-dark/60 hover:text-realty-dark transition-colors py-3 text-sm font-medium"
            @click="closeMenu"
          >
            Listings
          </NuxtLink>
          <NuxtLink
            to="/contact"
            class="text-realty-dark/60 hover:text-realty-dark transition-colors py-3 text-sm font-medium"
            @click="closeMenu"
          >
            Contact
          </NuxtLink>
          <NuxtLink
            to="/contact"
            class="mt-4 btn-glow text-white px-6 py-3 rounded-full text-sm font-bold text-center"
            @click="closeMenu"
          >
            BOOK A CALL
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </nav>
</template>
