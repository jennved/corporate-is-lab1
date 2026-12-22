import type { ProductPage } from '../api/client'
import { formatPrice } from '../lib/format'
import ProductCard from './ProductCard'

export default function ProductList({ page, stale }: { page: ProductPage; stale: boolean }) {
  return (
    <>
      <div className={stale ? 'grid stale' : 'grid'} aria-busy={stale}>
        {page.results.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
      {!stale && page.category_total && (
        <p>Стоимость всех найденных товаров — {formatPrice(page.category_total)}</p>
      )}
    </>
  )
}
