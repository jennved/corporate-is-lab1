import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { orderingOptions } from '../lib/catalogParams'

const SEARCH_DELAY = 300

export default function Filters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [draft, setDraft] = useState({ source: searchParams, values: searchParams })
  const timer = useRef<number | undefined>(undefined)
  const values = draft.source === searchParams ? draft.values : searchParams

  useEffect(() => () => window.clearTimeout(timer.current), [searchParams])

  function update(name: string, value: string, delayed = false) {
    window.clearTimeout(timer.current)
    const next = new URLSearchParams(values)
    if (value) next.set(name, value)
    else next.delete(name)
    next.delete('page')
    setDraft({ source: searchParams, values: next })

    function apply() {
      const result = new URLSearchParams(next)
      const q = result.get('q')?.trim()
      if (q) result.set('q', q)
      else result.delete('q')
      setSearchParams(result, { replace: delayed })
    }
    if (delayed) timer.current = window.setTimeout(apply, SEARCH_DELAY)
    else apply()
  }

  return (
    <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
      <label>
        Поиск
        <input type="search" placeholder="Название товара" value={values.get('q') ?? ''} onChange={(e) => update('q', e.target.value, true)} />
      </label>
      <label>
        Цена от
        <input
          type="number"
          min={0}
          value={values.get('price_min') ?? ''}
          onChange={(e) => update('price_min', e.target.value, true)}
        />
      </label>
      <label>
        до
        <input
          type="number"
          min={0}
          value={values.get('price_max') ?? ''}
          onChange={(e) => update('price_max', e.target.value, true)}
        />
      </label>
      <label className="inline">
        <input
          type="checkbox"
          checked={searchParams.get('in_stock') === 'true'}
          onChange={(e) => update('in_stock', e.target.checked ? 'true' : '')}
        />
        В наличии
      </label>
      <label className="inline">
        <input
          type="checkbox"
          checked={searchParams.get('on_sale') === 'true'}
          onChange={(e) => update('on_sale', e.target.checked ? 'true' : '')}
        />
        Со скидкой
      </label>
      <label>
        Сортировка
        <select
          value={searchParams.get('ordering') ?? ''}
          onChange={(e) => update('ordering', e.target.value)}
        >
          {orderingOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      {values.size > 0 && <button type="button" className="reset" onClick={() => {
        window.clearTimeout(timer.current)
        setDraft({ source: searchParams, values: new URLSearchParams() })
        setSearchParams({})
      }}>Сбросить всё</button>}
    </form>
  )
}
