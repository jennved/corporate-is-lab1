import type { Product } from '../api/client'

const fallback = '/no-image.svg'

function photoUrl(image: Product['image']) {
  if (!image) return fallback
  // The reverse proxy can return internal absolute URLs.
  return image.replace(/^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?=\/media\/)/, '')
}

// Original seed_catalog PNGs contain a white SKU on a solid category colour.
function isSeedTile(img: HTMLImageElement, sku: string) {
  if (
    img.naturalWidth !== 600 ||
    img.naturalHeight !== 400 ||
    !img.src.endsWith('/' + sku.toLowerCase() + '.png') ||
    new URL(img.src).origin !== location.origin
  )
    return false
  const canvas = document.createElement('canvas')
  canvas.width = 600
  canvas.height = 400
  const ctx = canvas.getContext('2d')
  if (!ctx) return false
  ctx.drawImage(img, 0, 0)
  const pixels = new Uint32Array(ctx.getImageData(0, 0, 600, 400).data.buffer)
  const colour = pixels[0]
  if (
    !['4c6ef5', '15aabf', '7950f2', 'fd7e14', '40c057', 'e64980', '868e96'].includes(
      Array.from(new Uint8Array(pixels.buffer, 0, 3), (n) => n.toString(16).padStart(2, '0')).join(
        '',
      ),
    )
  )
    return false
  let ink = 0
  for (let i = 0; i < pixels.length; i++) {
    if (pixels[i] === colour) continue
    if (i < 30 * 600 || i >= 115 * 600 || i % 600 > 390 || i % 600 < 25) return false
    ink++
  }
  return ink > 100
}

export default function ProductPhoto({
  product,
  large = false,
}: {
  product: Product
  large?: boolean
}) {
  const art = /^(NB|SP|HP|KT|VC|BK)-00[1-8]$/.test(product.sku) ? '/catalog/' + product.sku + '.svg' : fallback
  const src = product.image ? photoUrl(product.image) : art
  return (
    <img
      key={src}
      width="600"
      height="400"
      className={large ? 'product-image' : 'card-image'}
      loading={large ? 'eager' : 'lazy'}
      fetchPriority={large ? 'high' : 'auto'}
      src={src}
      alt={large ? product.name : ''}
      onLoad={({ currentTarget: img }) => {
        if (isSeedTile(img, product.sku)) img.src = art
      }}
      onError={({ currentTarget: img }) => {
        if (img.getAttribute('src') !== fallback) img.src = fallback
      }}
    />
  )
}
