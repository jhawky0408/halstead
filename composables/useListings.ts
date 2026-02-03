export interface Listing {
  slug: string
  name: string
  address: string
  neighborhood: string
  city: string
  category: 'house' | 'condo' | 'penthouse'
  price: string
  priceRaw: number
  beds: number
  baths: number | string
  sqft: string
  lotSize?: string
  yearBuilt: number
  image: string
  gallery: string[]
  description: string
  features: string[]
  status: string
  tag?: string
  featured: boolean
  neighborhoodDesc: string
  walkScore: number
  transitScore: number
  diningScore: number
}

function toSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

const allListings: Listing[] = [
  // Houses
  {
    slug: '',
    name: 'River Oaks Estate',
    address: '3421 River Oaks Boulevard',
    neighborhood: 'River Oaks',
    city: 'Houston',
    category: 'house',
    price: '8,950,000',
    priceRaw: 8950000,
    beds: 6,
    baths: '6.5',
    sqft: '9,200',
    lotSize: '.85',
    yearBuilt: 2019,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80',
    ],
    description: 'A masterfully crafted estate on one of Houston\'s most iconic boulevards. This River Oaks masterpiece offers grand living spaces, a chef\'s kitchen with custom Italian cabinetry, and a resort-style backyard with pool, outdoor kitchen, and lush landscaping. Every detail has been meticulously curated for the most discerning buyer.',
    features: ['Pool & Outdoor Kitchen', 'Chef\'s Kitchen', 'Wine Cellar', 'Motor Court', 'Smart Home', '4-Car Garage'],
    status: 'Just Listed',
    tag: 'Exclusive',
    featured: true,
    neighborhoodDesc: 'River Oaks is Houston\'s most prestigious residential neighborhood, known for its grand estates, towering oaks, and proximity to River Oaks Shopping Center and the Country Club. Tree-lined boulevards and impeccably manicured grounds define this timeless enclave.',
    walkScore: 62,
    transitScore: 45,
    diningScore: 85,
  },
  {
    slug: '',
    name: 'Memorial Manor',
    address: '12600 Memorial Drive',
    neighborhood: 'Memorial',
    city: 'Houston',
    category: 'house',
    price: '5,750,000',
    priceRaw: 5750000,
    beds: 5,
    baths: '5.5',
    sqft: '7,400',
    lotSize: '1.2',
    yearBuilt: 2021,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80',
    ],
    description: 'An extraordinary estate nestled on over an acre of manicured grounds in the Memorial neighborhoods. This architectural triumph features soaring ceilings, walls of glass opening to the verdant backyard, a resort-style infinity pool, and a separate guest house. A rare offering in one of Houston\'s most sought-after enclaves.',
    features: ['Infinity Pool', 'Guest House', 'Home Theater', 'Elevator', 'Summer Kitchen', '3-Car Garage'],
    status: 'Just Listed',
    tag: 'Trophy Property',
    featured: true,
    neighborhoodDesc: 'Memorial is one of Houston\'s premier residential areas, prized for its wooded lots, top-rated schools in the Spring Branch ISD, and proximity to Memorial Park — one of the largest urban parks in the country. Quiet streets and generous lot sizes create a serene retreat minutes from the city center.',
    walkScore: 42,
    transitScore: 35,
    diningScore: 72,
  },
  {
    slug: '',
    name: 'West University Classic',
    address: '3815 University Boulevard',
    neighborhood: 'West University',
    city: 'Houston',
    category: 'house',
    price: '3,200,000',
    priceRaw: 3200000,
    beds: 5,
    baths: 4,
    sqft: '4,800',
    lotSize: '.28',
    yearBuilt: 2017,
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80',
    ],
    description: 'A beautifully designed family home in the heart of West University Place. Warm hardwood floors, an open-concept living area, and a gourmet kitchen flow seamlessly into a lush backyard with a saltwater pool. Walking distance to West U Elementary and Rice Village shopping and dining.',
    features: ['Saltwater Pool', 'Gourmet Kitchen', 'Hardwood Floors', 'Mudroom', 'Study', '2-Car Garage'],
    status: 'Active',
    featured: false,
    neighborhoodDesc: 'West University Place is a charming city-within-a-city known for its tree-lined streets, top-rated schools, and strong sense of community. Just minutes from Rice Village and the Texas Medical Center, West U offers the perfect blend of suburban calm and urban convenience.',
    walkScore: 78,
    transitScore: 55,
    diningScore: 82,
  },
  {
    slug: '',
    name: 'Heights Craftsman',
    address: '1422 Harvard Street',
    neighborhood: 'The Heights',
    city: 'Houston',
    category: 'house',
    price: '1,850,000',
    priceRaw: 1850000,
    beds: 4,
    baths: '3.5',
    sqft: '3,600',
    lotSize: '.18',
    yearBuilt: 2022,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
    ],
    description: 'A stunning new-construction craftsman in the heart of the Houston Heights. This thoughtfully designed home blends the neighborhood\'s signature character with modern luxury — wide-plank oak floors, a chef\'s kitchen with waterfall island, and a covered outdoor living area with fireplace. Steps from 19th Street shops and White Oak Music Hall.',
    features: ['Outdoor Fireplace', 'Chef\'s Kitchen', 'Wide-Plank Oak', 'Covered Patio', 'Smart Home', 'EV Charging'],
    status: 'Active',
    featured: false,
    neighborhoodDesc: 'The Heights is one of Houston\'s most vibrant and walkable neighborhoods, celebrated for its historic bungalows, thriving local restaurant scene along 19th Street, and the popular Heights Hike & Bike Trail. A creative, community-driven neighborhood with deep roots and modern energy.',
    walkScore: 82,
    transitScore: 48,
    diningScore: 90,
  },
  // Condos
  {
    slug: '',
    name: 'Upper Kirby High-Rise',
    address: '3433 Westheimer Road #2801',
    neighborhood: 'Upper Kirby',
    city: 'Houston',
    category: 'condo',
    price: '2,100,000',
    priceRaw: 2100000,
    beds: 3,
    baths: '3.5',
    sqft: '3,200',
    yearBuilt: 2020,
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    ],
    description: 'A stunning high-rise residence in the heart of Upper Kirby with sweeping skyline views. This corner unit features floor-to-ceiling windows, an open chef\'s kitchen, and a generous balcony for entertaining. Building amenities include a rooftop pool, fitness center, and 24-hour concierge.',
    features: ['Skyline Views', 'Corner Unit', 'Concierge', 'Rooftop Pool', 'Fitness Center', '2-Car Parking'],
    status: 'Active',
    tag: 'Price Reduced',
    featured: true,
    neighborhoodDesc: 'Upper Kirby is one of Houston\'s most desirable inner-loop neighborhoods, known for its walkable streets, upscale boutiques along Kirby Drive, and a thriving restaurant scene. Close to River Oaks and the Galleria, it offers a sophisticated urban lifestyle.',
    walkScore: 80,
    transitScore: 52,
    diningScore: 92,
  },
  {
    slug: '',
    name: 'Museum District Residence',
    address: '4820 Caroline Street #1205',
    neighborhood: 'Museum District',
    city: 'Houston',
    category: 'condo',
    price: '1,450,000',
    priceRaw: 1450000,
    beds: 2,
    baths: 2,
    sqft: '1,900',
    yearBuilt: 2018,
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
    ],
    description: 'A bright and refined residence in Houston\'s culturally rich Museum District. Thoughtfully designed with premium finishes, floor-to-ceiling windows, and a private balcony overlooking Hermann Park. Walk to the Museum of Fine Arts, the Menil Collection, and Rice University in minutes.',
    features: ['Park Views', 'Private Balcony', 'In-Unit Laundry', 'Deeded Parking', 'Storage', 'Pet Friendly'],
    status: 'Active',
    featured: false,
    neighborhoodDesc: 'Houston\'s Museum District is home to 19 world-class museums, Hermann Park, and the Houston Zoo. Tree-lined streets, proximity to Rice University, and a vibrant cultural calendar make this one of the city\'s most desirable and walkable neighborhoods.',
    walkScore: 85,
    transitScore: 62,
    diningScore: 88,
  },
  {
    slug: '',
    name: 'Montrose Modern Loft',
    address: '1515 West Gray Street #410',
    neighborhood: 'Montrose',
    city: 'Houston',
    category: 'condo',
    price: '895,000',
    priceRaw: 895000,
    beds: 2,
    baths: 2,
    sqft: '1,650',
    yearBuilt: 2023,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    ],
    description: 'A sleek, new-construction loft in the heart of Montrose — Houston\'s most eclectic neighborhood. Soaring ceilings, polished concrete floors, and an open floor plan create a gallery-like living space. Steps from Westheimer\'s best restaurants, galleries, and the Menil Collection.',
    features: ['12-Foot Ceilings', 'Polished Concrete', 'Rooftop Deck', 'Gated Parking', 'Fitness Center', 'Pet Friendly'],
    status: 'Just Listed',
    featured: false,
    neighborhoodDesc: 'Montrose is Houston\'s most eclectic and culturally vibrant neighborhood, known for its independent boutiques, world-class restaurants, art galleries, and the iconic Menil Collection. A walkable, diverse community with character and energy unlike anywhere else in the city.',
    walkScore: 84,
    transitScore: 50,
    diningScore: 95,
  },
  // Penthouses
  {
    slug: '',
    name: 'Tanglewood Penthouse',
    address: '5100 San Felipe Street PH',
    neighborhood: 'Tanglewood',
    city: 'Houston',
    category: 'penthouse',
    price: '4,500,000',
    priceRaw: 4500000,
    beds: 4,
    baths: '4.5',
    sqft: '5,100',
    yearBuilt: 2022,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    ],
    description: 'An extraordinary penthouse overlooking the Tanglewood neighborhood and the Houston skyline. This brand-new residence features a private rooftop terrace with plunge pool, designer interiors with imported Italian finishes, and panoramic views from every room. The pinnacle of Houston luxury living.',
    features: ['Skyline Views', 'Private Rooftop', 'Plunge Pool', 'Designer Interiors', 'Wine Room', '3-Car Garage'],
    status: 'Just Listed',
    tag: 'New Construction',
    featured: true,
    neighborhoodDesc: 'Tanglewood is one of Houston\'s most established and prestigious neighborhoods, known for its generous lots, mature trees, and proximity to the Galleria and Memorial Park. A quiet, family-friendly enclave with easy access to the best of Houston.',
    walkScore: 55,
    transitScore: 40,
    diningScore: 78,
  },
  {
    slug: '',
    name: 'Galleria Sky Residence',
    address: '2727 Kirby Drive PH',
    neighborhood: 'Upper Kirby',
    city: 'Houston',
    category: 'penthouse',
    price: '3,250,000',
    priceRaw: 3250000,
    beds: 3,
    baths: 3,
    sqft: '3,800',
    yearBuilt: 2019,
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80',
    ],
    description: 'A sun-drenched penthouse in the heart of Upper Kirby with sweeping views of the Houston skyline and Galleria. Open-concept living with a gourmet kitchen, wraparound terrace, and two-car parking. Steps from Kirby Drive\'s boutique shops, world-class dining, and River Oaks Park.',
    features: ['Skyline Views', 'Wraparound Terrace', 'Gourmet Kitchen', 'In-Unit Laundry', '2-Car Parking', 'Concierge'],
    status: 'Active',
    featured: false,
    neighborhoodDesc: 'Upper Kirby is one of Houston\'s most desirable inner-loop neighborhoods, known for its walkable streets, upscale boutiques along Kirby Drive, and a thriving restaurant scene. Close to River Oaks and the Galleria, it offers a sophisticated urban lifestyle.',
    walkScore: 80,
    transitScore: 52,
    diningScore: 92,
  },
]

// Generate slugs
allListings.forEach(l => { l.slug = toSlug(l.name) })

export function useListings() {
  const getAll = () => allListings

  const getByCategory = (category: string) => {
    if (category === 'all') return allListings
    return allListings.filter(l => l.category === category)
  }

  const getBySlug = (slug: string) => {
    return allListings.find(l => l.slug === slug) || null
  }

  const getSimilar = (listing: Listing, limit = 3) => {
    return allListings
      .filter(l => l.slug !== listing.slug)
      .sort((a, b) => {
        // Prioritize same neighborhood, then same category
        const aScore = (a.neighborhood === listing.neighborhood ? 2 : 0) + (a.category === listing.category ? 1 : 0)
        const bScore = (b.neighborhood === listing.neighborhood ? 2 : 0) + (b.category === listing.category ? 1 : 0)
        return bScore - aScore
      })
      .slice(0, limit)
  }

  const categories = [
    { id: 'all', name: 'All Properties' },
    { id: 'house', name: 'Houses' },
    { id: 'condo', name: 'Condos' },
    { id: 'penthouse', name: 'Penthouses' },
  ]

  return { getAll, getByCategory, getBySlug, getSimilar, categories }
}
