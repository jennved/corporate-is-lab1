import { makePage, makeProduct } from '../test/fixtures'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import { server } from '../test/server'
import { renderRoute } from '../test/render'
import CatalogPage from './CatalogPage'

test('показывает товары и их количество', async () => {
  renderRoute(<CatalogPage />)
  expect(await screen.findByText('Книга «Канбан»')).toBeInTheDocument()
  expect(screen.getByText('Найдено: 2')).toBeInTheDocument()
  expect(screen.getByText('1 290 ₽')).toBeInTheDocument()
})

test('передаёт фильтры из адреса в запрос к API', async () => {
  let requested = ''
  server.use(
    http.get('*/api/catalog/products/', ({ request }) => {
      requested = new URL(request.url).search
      return HttpResponse.json({ count: 0, next: null, previous: null, results: [] })
    }),
  )
  renderRoute(<CatalogPage />, '/?category=books&ordering=-price&in_stock=true')
  expect(await screen.findByText(/Ничего не найдено/)).toBeInTheDocument()
  expect(new URLSearchParams(requested).get('category')).toBe('books')
  expect(new URLSearchParams(requested).get('ordering')).toBe('-price')
})

test('сортировка меняет адрес и сбрасывает страницу', async () => {
  renderRoute(<CatalogPage />, '/?page=2')
  await screen.findByText('Книга «Канбан»')
  await userEvent.selectOptions(screen.getByLabelText('Сортировка'), '-price')
  expect(screen.getByTestId('location')).toHaveTextContent('/?ordering=-price')
})

test('при ошибке сервера показывает сообщение и кнопку повтора', async () => {
  server.use(
    http.get('*/api/catalog/products/', () =>
      HttpResponse.json({ detail: 'Сервис недоступен' }, { status: 503 }),
    ),
  )
  renderRoute(<CatalogPage />)
  expect(await screen.findByRole('alert')).toHaveTextContent('Сервис недоступен')
  expect(screen.getByRole('button', { name: 'Повторить' })).toBeInTheDocument()
})

test('подсказка ведёт на исправленный запрос', async () => {
  server.use(http.get('*/api/catalog/products/', () =>
    HttpResponse.json({ count: 0, results: [], suggestion: 'Канбан' })))
  renderRoute(<CatalogPage />, '/?q=канбн')
  await userEvent.click(await screen.findByText('Канбан'))
  expect(screen.getByTestId('location')).toHaveTextContent('/?q=' + encodeURIComponent('Канбан'))
})

test('поиск и обе цены формируют один запрос через 300 мс', async () => {
  const calls: URLSearchParams[] = []
  server.use(http.get('*/api/catalog/products/', ({ request }) => {
    calls.push(new URL(request.url).searchParams)
    return HttpResponse.json({ count: 0, results: [] })
  }))
  renderRoute(<CatalogPage />, '/?page=2')
  await screen.findByText(/Ничего не найдено/)
  calls.length = 0
  await userEvent.type(screen.getByLabelText('Поиск'), 'код')
  await userEvent.type(screen.getByLabelText('Цена от'), '100')
  await userEvent.type(screen.getByLabelText('до'), '900')
  expect(calls).toHaveLength(0)
  await screen.findByText(/price_max=900/)
  await new Promise(resolve => setTimeout(resolve, 70))
  expect(calls).toHaveLength(1)
  expect(Object.fromEntries(calls[0])).toEqual({ q: 'код', price_min: '100', price_max: '900' })
})

test('сумма категории приходит с сервера для всех страниц', async () => {
  server.use(http.get('*/api/catalog/products/', () =>
    HttpResponse.json({ ...makePage([makeProduct()]), count: 21, category_total: '24000.50' })))
  renderRoute(<CatalogPage />, '/?category=books')
  expect(await screen.findByText(/Стоимость всех/)).toHaveTextContent('24 000,5 ₽')
  expect(screen.getByText('Книга «Чистый код»')).toHaveAttribute('href', '/products/bk-001')
})
