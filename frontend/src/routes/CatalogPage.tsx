import { useQuery } from '@tanstack/react-query'
import { Link, useSearchParams } from 'react-router'
import { productsQuery } from '../api/queries'
import Filters from '../components/Filters'
import Pagination from '../components/Pagination'
import ProductList from '../components/ProductList'
import ProductGridSkeleton from '../components/ProductGridSkeleton'
import { parseCatalogParams } from '../lib/catalogParams'

export default function CatalogPage() {
  const [searchParams] = useSearchParams()
  const query = parseCatalogParams(searchParams)
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useQuery(
    productsQuery(query),
  )

  return (
    <>
      {!searchParams.size && (
        <div className="promo">
          <span>ВИТРИНА · ПОДБОРКА</span>
          <strong>В ритме музыки</strong>
          <Link to="/?q=наушники">Все наушники →</Link>
          <img alt="" src="/catalog/HP-002.svg" />
        </div>
      )}
      <h1>Каталог</h1>
      <Filters key={query.category ?? ''} />
      {isPending ? (
        <ProductGridSkeleton />
      ) : isError ? (
        <div className="load-error" role="alert">
          <p>Не удалось загрузить каталог: {error.message}</p>
          <button type="button" onClick={() => void refetch()}>
            Повторить
          </button>
        </div>
      ) : data.results.length === 0 ? (
        <p className="muted">Ничего не найдено. {data.suggestion ? <>Возможно, вы искали <Link to={'/?q=' + encodeURIComponent(data.suggestion)}>{data.suggestion}</Link>?</> : 'Измените условия поиска.'}</p>
      ) : (
        <>
          <p className="muted">Найдено: {data.count}</p>
          <ProductList page={data} stale={isPlaceholderData} />
          <Pagination count={data.count} />
        </>
      )}
    </>
  )
}
