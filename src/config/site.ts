export const HOME_BANNER = {
  webp: [
    { src: '/images/banners/banner-1-1280.webp', width: 1280 },
    { src: '/images/banners/banner-1-2560.webp', width: 2560 },
  ],
  jpeg: [
    { src: '/images/banners/banner-1-1280.jpg', width: 1280 },
    { src: '/images/banners/banner-1-2560.jpg', width: 2560 },
  ],
} as const

/**
 * Homepage hero slider banners, in display order. The second banner is
 * served as SVG-wrapped WebP (banner-2-*.svg) at the same 2560x533 size.
 */
export const HOME_BANNERS = [
  {
    alt: 'CULTURAFT — new arrivals and current offers',
    href: '/shop',
    webp: HOME_BANNER.webp,
    jpeg: HOME_BANNER.jpeg,
  },
  {
    alt: 'CULTURAFT — Handcrafted Furniture & Home Decor. Where Tradition Meets Modern Living',
    href: '/shop',
    svg: [
      { src: '/images/banners/banner-2-1280.svg', width: 1280 },
      { src: '/images/banners/banner-2-2560.svg', width: 2560 },
    ],
  },
] as const

/**
 * Campaign banners placed between homepage sections, keyed by section.
 * Artwork supplied by Neeraj (Dec 2026), served as SVG-wrapped WebP
 * at the same 2560x533 size as the hero banners.
 */
export const SECTION_BANNERS = {
  homeDecor: {
    alt: 'CULTURAFT Jodhpur - The Colour of Craft. Hand-painted bowls and paper mache decor. Explore home decor',
    href: '/shop',
    svg: [
      { src: '/images/banners/banner-home-decor-1280.svg', width: 1280 },
      { src: '/images/banners/banner-home-decor-2560.svg', width: 2560 },
    ],
  },
  bunai: {
    alt: 'CULTURAFT - Handwoven Benches. Solid wood, natural rope, made in Jodhpur. Shop the collection',
    href: '/category/benches',
    svg: [
      { src: '/images/banners/banner-bunai-1280.svg', width: 1280 },
      { src: '/images/banners/banner-bunai-2560.svg', width: 2560 },
    ],
  },
  patio: {
    alt: 'CULTURAFT - Outdoor Living. Rope lounge sets for slow afternoons. Shop now',
    href: '/category/sofas',
    svg: [
      { src: '/images/banners/banner-patio-1280.svg', width: 1280 },
      { src: '/images/banners/banner-patio-2560.svg', width: 2560 },
    ],
  },
} as const

export function toSrcSet(
  sources: readonly { src: string; width: number }[],
): string {
  return sources.map(({ src, width }) => `${src} ${width}w`).join(', ')
}
