import type { PriceGuide } from '../types'

/**
 * Starting prices ("from $X") supplied by the owner (2026-11-30).
 * These are starting points, not quotes: every page that shows them also shows `priceDisclaimer`.
 * Change a number here and it updates the pricing page, service pages, the homepage
 * service finder, JSON-LD offers, and llms.txt together.
 */
export const priceGuides: PriceGuide[] = [
  {
    id: 'painting',
    title: 'Painting',
    icon: 'PaintRoller',
    from: 1.5,
    unit: 'per sq ft of wall surface',
    unitText: 'square foot of paintable wall surface',
    detail: 'Interior and exterior painting, measured by the paintable wall surface, not the floor area of the home.',
    services: ['interior-painting', 'exterior-painting', 'commercial-painting'],
    href: '/painting'
  },
  {
    id: 'kitchen',
    title: 'Kitchen updates',
    icon: 'CookingPot',
    from: 6000,
    unit: 'per project',
    unitText: 'project',
    detail: 'Kitchen updates such as cabinet refinishing, countertops, backsplash, and fixtures. Full kitchen remodels are priced by estimate.',
    services: ['kitchen-remodeling'],
    href: '/services/kitchen-remodeling'
  },
  {
    id: 'room-additions',
    title: 'Room additions',
    icon: 'HousePlus',
    from: 250,
    unit: 'per sq ft',
    unitText: 'square foot of added floor area',
    detail: 'New living space added to your home. Size, structure, permits, and finishes set the final price.',
    services: ['room-additions'],
    href: '/services/room-additions'
  },
  {
    id: 'flooring',
    title: 'Flooring installation',
    icon: 'Layers',
    from: 2,
    unit: 'per sq ft',
    unitText: 'square foot, installation labor',
    qualifier: 'Labor only',
    detail: 'Installation labor for new floors. Flooring materials are priced separately.',
    services: ['flooring-installation'],
    href: '/services/flooring-installation'
  },
  {
    id: 'fences',
    title: 'Wood fencing',
    icon: 'Fence',
    from: 40,
    unit: 'per linear ft',
    unitText: 'linear foot of wood fence, installed',
    qualifier: 'Installed',
    detail: 'New wood fences, installed. Height, wood type, gates, and removal of an old fence affect the price.',
    services: ['fences-gates'],
    href: '/services/fences-gates'
  },
  {
    id: 'repairs',
    title: 'Small repairs',
    icon: 'Wrench',
    from: 150,
    unit: 'per visit',
    unitText: 'visit',
    detail: 'Drywall patches, dry rot spots, and lists of small jobs around the home or business.',
    services: ['handyman-services', 'drywall-repair', 'dry-rot-repair'],
    href: '/services/handyman-services'
  }
]

export const pricingPath = '/pricing'

export const priceDisclaimer =
  'Starting prices, not quotes. Your price depends on size, materials, and site conditions, and is confirmed in a free written estimate.'

/** "$1.50", "$6,000" */
export const formatPrice = (n: number) =>
  `$${n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`

export const priceLabel = (p: PriceGuide) => `from ${formatPrice(p.from)} ${p.unit}`

export const priceById = (id: string) => priceGuides.find((p) => p.id === id)
export const priceForService = (slug: string) => priceGuides.find((p) => p.services.includes(slug))
