import { screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { categories } from '../test/fixtures'
import { renderRoute } from '../test/render'
import Breadcrumbs from './Breadcrumbs'

test('родители категории идут от корня к товару', async () => {
  renderRoute(<Breadcrumbs category={categories[1]} />)
  await screen.findByText('Книги')
  expect(screen.getAllByRole('link').map(a => a.getAttribute('href'))).toEqual([
    '/', '/?category=books', '/?category=programming',
  ])
})
