import { expect, test } from 'vitest'
import { primaryFirst } from './statuses'

test('отмена последняя, исходные данные API не меняются', () => {
  const allowed = ['cancelled', 'confirmed'] as const
  expect(primaryFirst(allowed)).toEqual(['confirmed', 'cancelled'])
  expect(allowed[0]).toBe('cancelled')
  expect(primaryFirst(['cancelled', 'shipped'])).toEqual(['shipped', 'cancelled'])
  expect(primaryFirst([])).toEqual([])
})
