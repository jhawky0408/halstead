# Jordan Halstead - Luxury Real Estate | Nuxt 3 Website

## Tech Stack
- **Nuxt 3** (v3.20.2) with Vue 3 and TypeScript
- **Tailwind CSS** via @nuxtjs/tailwindcss
- **Nuxt Image** for image optimization (Unsplash source)
- **AOS** (Animate On Scroll) for scroll-triggered animations
- **Fonts**: Cormorant Garamond (serif display), DM Sans (sans body)

## Project Structure
```
app.vue                              # Root layout (navbar + page + footer)
error.vue                            # Error page (404/500)
pages/
  index.vue                          # Home — hero, stats, about, featured, services, testimonials
  about.vue                          # Agent story, credentials, values, timeline, achievements
  contact.vue                        # Contact form + office location
  listings/
    index.vue                        # All listings with category filtering
    [slug].vue                       # Individual listing detail page
components/
  shared/
    TheNavbar.vue                    # Fixed responsive navbar
    TheFooter.vue                    # Site footer
    CtaSection.vue                   # Shared call-to-action section
  home/
    HeroTwo.vue                      # Home hero (primary)
    HeroSectionCarousel.vue          # Hero variant (carousel)
    HeroSectionParallax.vue          # Hero variant (parallax)
    HeroStats.vue                    # Stats bar below hero
    AboutSection.vue                 # About preview on home
    FeaturedListing.vue              # Single featured listing card
    FeaturedListings.vue             # Featured listings grid
    ServicesSection.vue              # Services/expertise grid
    TestimonialsSection.vue          # Client testimonials
  about/
    AboutHero.vue                    # About page hero
    AboutStory.vue                   # Agent bio and story
    AboutTeam.vue                    # Single-agent showcase with credentials
    AboutValues.vue                  # Core values grid
    AboutTimeline.vue                # Career milestones
    AboutAchievements.vue            # Awards and recognition
  contact/
    ContactHero.vue                  # Contact page hero
    ContactForm.vue                  # Contact form + info cards
    ContactOffice.vue                # Office location with photo
  listings/
    ListingsHero.vue                 # Listings page hero
    ListingsGrid.vue                 # Filterable property grid
    ListingsSpotlight.vue            # Featured property spotlight
    ListingsProcess.vue              # How the buying process works
  listing/
    ListingHero.vue                  # Property detail hero
    ListingDetails.vue               # Property details + stats card
    ListingGallery.vue               # Image gallery grid
    ListingNeighborhood.vue          # Neighborhood info section
    ListingAgent.vue                 # Agent CTA section
    ListingSimilar.vue               # Similar properties
composables/
  useListings.ts                     # 9 Houston luxury listings data + helpers
plugins/
  aos.client.ts                      # AOS initialization (client-only)
assets/css/
  main.css                           # Global styles, utilities, animations
```

## Commands
```bash
npm run dev        # Dev server at http://localhost:8282 (ALWAYS RUNNING — do NOT run build/dev commands)
```

## Important
- **Do NOT run `npm run build`, `npm run dev`, or any build/generate commands.** The dev server with HMR is always running. Just edit files and they hot-reload automatically.
- **Do NOT run `npx nuxi prepare` or clear `.nuxt` cache** unless explicitly asked.

## Design System
- **Theme**: Light & elegant with warm earth tones
- **Colors**:
  - `realty-cream` (#FDFBF7) — primary background
  - `realty-surface` (#F5F0EB) — alternate light background
  - `realty-dark` (#2C2825) — primary text, dark sections
  - `realty-gold` (#C4956A) — terracotta/copper accent
  - `realty-bronze` (#8B7355) — secondary accent
  - `realty-sage` (#7D8C6E) — tertiary accent
  - `realty-sand` (#E8DDD0) — highlight
- **Effects**: Subtle card elevations with warm shadows, soft gradients
- **Animations**: AOS scroll triggers, Tailwind keyframes (float, pulse, blob, fade-in, slide-up)
- **Custom classes**: `.gradient-text`, `.btn-glow`, `.accent-line`, `.eyebrow`, `.neg`
- **Accessibility**: prefers-reduced-motion respected, focus-visible states, semantic HTML, ARIA labels

## Key Patterns
- All components use `<script setup lang="ts">` (Composition API)
- Images use `<NuxtImg>` with lazy/eager loading strategies
- Listing data is centralized in `composables/useListings.ts` (9 Houston properties)
- Tailwind config extends theme with custom colors, fonts, spacing, animations, and shadows
- Dev server runs on port 8282
- Single-agent branding: "Jordan Halstead" — uses I/me/my language throughout
- Houston, Texas location with neighborhoods: River Oaks, Memorial, West University, The Heights, Upper Kirby, Museum District, Montrose, Tanglewood

## No Tests
No testing framework is currently configured.
