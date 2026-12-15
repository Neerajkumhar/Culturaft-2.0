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

export function toSrcSet(
  sources: readonly { src: string; width: number }[],
): string {
  return sources.map(({ src, width }) => `${src} ${width}w`).join(', ')
}
