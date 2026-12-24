import { Link } from 'react-router-dom'
import { SECTION_BANNERS, toSrcSet } from '@/config/site'

type SectionBannerKey = keyof typeof SECTION_BANNERS

/**
 * Full-bleed campaign banner placed between homepage sections.
 * Artwork is a designed 2560x533 image served as SVG-wrapped WebP
 * at two widths, matching the hero PromoBanner treatment.
 */
export function SectionBanner({ banner }: { banner: SectionBannerKey }) {
  const { alt, href, svg } = SECTION_BANNERS[banner]

  return (
    <section aria-label={alt} className="bg-sand">
      <Link
        to={href}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink"
      >
        <img
          src={svg[1].src}
          srcSet={toSrcSet(svg)}
          sizes="100vw"
          alt={alt}
          width={2560}
          height={533}
          loading="lazy"
          decoding="async"
          className="block aspect-[2560/533] w-full object-cover"
        />
      </Link>
    </section>
  )
}
