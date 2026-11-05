'use client'

import Image, { type ImageLoaderProps, type ImageProps } from 'next/image'

// Pre-generated WebP variants keep previews and production independent of
// server-side encoders. Next/Image still supplies srcset, sizes and lazy loading.
function localImageLoader({ src, width }: ImageLoaderProps) {
  const widths = src.includes('dinis-felix')
    ? [384, 768, 960]
    : src.includes('masterbeer-loira')
      ? [384, 680]
      : src.includes('ifprotec-cover')
        ? [384, 768, 1400, 1859]
        : [384, 768, 1400]
  const selected = widths.find((size) => size >= width) ?? widths[widths.length - 1]
  const asset =
    selected === widths[widths.length - 1] ? src : src.replace('.webp', `-${selected}.webp`)
  return `${asset}?w=${selected}`
}

export default function PortfolioImage(props: ImageProps) {
  return <Image {...props} alt={props.alt} loader={localImageLoader} />
}
