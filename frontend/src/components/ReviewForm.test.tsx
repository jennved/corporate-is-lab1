import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import { renderRoute } from '../test/render'
import { server } from '../test/server'
import ReviewForm from './ReviewForm'

test('оценка с клавиатуры и ошибка повторного отзыва', async () => {
  const message = 'Вы уже оставили отзыв на этот товар.'
  let body: unknown
  server.use(http.post('*/api/catalog/products/book/reviews/', async ({request}) => {
    body = await request.json()
    return HttpResponse.json([message], { status: 400 })
  }))
  renderRoute(<ReviewForm slug="book" />)
  const user = userEvent.setup()
  await user.tab()
  await user.keyboard(' {ArrowRight}')
  await user.type(screen.getByLabelText('Текст отзыва'), 'Есть замечания')
  await user.click(screen.getByText('Отправить отзыв'))
  expect(await screen.findByRole('alert')).toHaveTextContent(message)
  expect(body).toEqual({ rating: 2, text: 'Есть замечания' })
})
