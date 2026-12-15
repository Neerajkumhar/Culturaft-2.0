import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { HOME_BANNERS, toSrcSet } from '@/config/site'

const SLIDE_INTERVAL_MS = 5000

/**
 * Promo banner slider — the full-bleed strip that opens the homepage.
 * Each artwork is a designed 4.8:1 image (2560×533), served at two widths
 * so phones do not download the large file. Slides cross-fade automatically
 * every 5 seconds, pause on hover/focus, and respect reduced-motion.
 *
 * Sits above the fold, so the first slide loads eagerly at high priority.
 * Update the banner list in `@/config/site` to match the current campaign.
 */
export function PromoBanner() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || HOME_BANNERS.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % HOME_BANNERS.length)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [paused, active])

  return (
    <section
      aria-label="Current offers"
      aria-roledescription="carousel"
      className="bg-sand"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[2560/533] w-full overflow-hidden">
        {HOME_BANNERS.map((banner, index) => {
          const isActive = index === active
          return (
            <Link
              key={banner.alt}
              to={banner.href}
              aria-hidden={!isActive}
              tabIndex={isActive ? undefined : -1}
              className={`absolute inset-0 block transition-opacity duration-700 ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink ${
                isActive
                  ? 'z-10 opacity-100'
                  : 'pointer-events-none z-0 opacity-0'
              }`}
            >
              {'webp' in banner ? (
                <picture>
                  <source
                    type="image/webp"
                    sizes="100vw"
                    srcSet={toSrcSet(banner.webp)}
                  />
                  <img
                    src={banner.jpeg[1].src}
                    srcSet={toSrcSet(banner.jpeg)}
                    sizes="100vw"
                    alt={banner.alt}
                    width={2560}
                    height={533}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : 'low'}
                    decoding="async"
                    className="block h-full w-full object-cover"
                  />
                </picture>
              ) : (
                <img
                  src={banner.svg[1].src}
                  srcSet={toSrcSet(banner.svg)}
                  sizes="100vw"
                  alt={banner.alt}
                  width={2560}
                  height={533}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'low'}
                  decoding="async"
                  className="block h-full w-full object-cover"
                />
              )}
            </Link>
          )
        })}

        {HOME_BANNERS.length > 1 && (
          <div className="absolute inset-x-0 bottom-2 z-20 flex justify-center gap-1.5 sm:bottom-3">
            {HOME_BANNERS.map((banner, index) => (
              <button
                key={banner.alt}
                type="button"
                aria-label={`Show banner ${index + 1}`}
                aria-current={index === active}
                onClick={() => setActive(index)}
                className={`h-1.5 rounded-full shadow-sm transition-all duration-300 ${
                  index === active
                    ? 'w-6 bg-ink/80'
                    : 'w-1.5 bg-white/80 hover:bg-white'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
