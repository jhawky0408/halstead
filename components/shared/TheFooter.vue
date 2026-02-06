<script setup lang="ts">
const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Listings', href: '/listings' },
  { name: 'Contact', href: '/contact' }
]

const services = [
  { name: 'Buying', href: '/listings' },
  { name: 'Selling', href: '/contact' },
  { name: 'Luxury Homes', href: '/listings' },
  { name: 'Investment Properties', href: '/listings' }
]
</script>

<template>
  <footer class="bg-realty-dark pt-16 md:pt-20 pb-8 relative overflow-hidden">
    <!-- Background decoration -->
    <div class="absolute top-0 left-0 w-64 h-64 bg-realty-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

    <div class="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 relative">
      <!-- Main footer grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12 md:mb-16">
        <!-- Brand Column -->
        <div class="col-span-2 md:col-span-1" data-aos="fade-up" data-aos-delay="0">
          <a href="/" class="flex items-center gap-1.5 mb-4">
            <span class="text-white text-2xl font-display tracking-tight">Halstead</span>
            <div class="w-2.5 h-2.5 bg-realty-gold rounded-full"></div>
          </a>
          <p class="text-white/50 text-sm leading-relaxed mb-6">
            Jordan Halstead — Houston's premier luxury real estate advisor since 2016.
          </p>
          <!-- Social Links -->
          <div class="flex gap-3">
            <a href="#" class="w-9 h-9 bg-white/5 hover:bg-realty-gold rounded-lg flex items-center justify-center text-white/60 hover:text-white transition-all">
              <IconInstagram class="w-4 h-4" />
            </a>
            <a href="#" class="w-9 h-9 bg-white/5 hover:bg-realty-gold rounded-lg flex items-center justify-center text-white/60 hover:text-white transition-all">
              <IconLinkedIn class="w-4 h-4" />
            </a>
            <a href="#" class="w-9 h-9 bg-white/5 hover:bg-realty-gold rounded-lg flex items-center justify-center text-white/60 hover:text-white transition-all">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div data-aos="fade-up" data-aos-delay="100">
          <h4 class="text-white text-sm font-semibold mb-5 uppercase tracking-wider">Quick Links</h4>
          <ul class="space-y-3">
            <li v-for="link in quickLinks" :key="link.name">
              <NuxtLink :to="link.href" class="text-white/50 hover:text-realty-gold transition-colors text-sm flex items-center gap-2 group">
                <span class="w-1 h-1 bg-realty-gold/50 rounded-full group-hover:bg-realty-gold transition-colors"></span>
                {{ link.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div data-aos="fade-up" data-aos-delay="200">
          <h4 class="text-white text-sm font-semibold mb-5 uppercase tracking-wider">Services</h4>
          <ul class="space-y-3">
            <li v-for="(item, index) in services" :key="index">
              <NuxtLink :to="item.href" class="text-white/50 hover:text-realty-gold transition-colors text-sm flex items-center gap-2 group">
                <span class="w-1 h-1 bg-realty-gold/50 rounded-full group-hover:bg-realty-gold transition-colors"></span>
                {{ item.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Office Info -->
        <div data-aos="fade-up" data-aos-delay="300">
          <h4 class="text-white text-sm font-semibold mb-5 uppercase tracking-wider">Office</h4>
          <div class="space-y-4 text-sm">
            <div>
              <p class="text-white/50 mb-1">Address</p>
              <p class="text-white/70">2929 Westheimer Road<br/>Suite 400<br/>Houston, TX 77098</p>
            </div>
            <div>
              <p class="text-white/50 mb-1">Phone</p>
              <a href="tel:+17135550100" class="text-white/70 hover:text-realty-gold transition-colors">(713) 555-0100</a>
            </div>
            <div>
              <p class="text-white/50 mb-1">Email</p>
              <a href="mailto:jordan@halsteadrealty.com" class="text-white/70 hover:text-realty-gold transition-colors">jordan@halsteadrealty.com</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Market Updates Section -->
      <div class="border-t border-white/10 pt-8 mb-8" data-aos="fade-up" data-aos-delay="350">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h4 class="text-white font-semibold mb-1">Get Market Updates</h4>
            <p class="text-white/50 text-sm">Stay informed on Houston's luxury real estate market.</p>
          </div>
          <form class="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              class="flex-1 md:w-64 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-realty-gold/50 transition-colors"
            />
            <button type="submit" class="btn-glow text-white px-6 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap w-full sm:w-auto">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left" data-aos="fade-up" data-aos-delay="400">
        <p class="text-white/40 text-xs">
          &copy; 2025 Halstead Realty. All Rights Reserved. DRE #01234567 &middot; CLHMS Certified
        </p>
        <div class="flex gap-6 text-xs">
          <a href="#" class="text-white/40 hover:text-realty-gold transition-colors">Terms of Use</a>
          <a href="#" class="text-white/40 hover:text-realty-gold transition-colors">Privacy Policy</a>
          <a href="#" class="text-white/40 hover:text-realty-gold transition-colors">Fair Housing</a>
        </div>
      </div>
    </div>
  </footer>
</template>
