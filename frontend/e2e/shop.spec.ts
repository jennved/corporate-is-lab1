import { expect, test } from '@playwright/test'
import { loginAs } from './helpers.ts'
const buyer = process.env.E2E_BUYER ?? "lab9buyer"
const manager = process.env.E2E_MANAGER ?? "lab9manager"
const password = process.env.E2E_PASSWORD
if (!password) throw new Error("Не задан E2E_PASSWORD")
const testPassword: string = password

test('гость собирает корзину, входит и оформляет заказ', async ({ page }) => {
  await page.goto('/?category=books&in_stock=true')
  const card = page.locator('.card').first()
  const name = await card.locator('h2').innerText()
  await card.getByRole('button', { name: 'В корзину' }).click()
  await expect(page.getByRole('link', { name: /Корзина: 1 шт\./ })).toBeVisible()

  await page.getByRole('link', { name: /Корзина/ }).click()
  await page.getByRole('link', { name: 'Оформить заказ' }).click()
  await expect(page).toHaveURL(/\/login\?next=%2Fcheckout/)

  await page.getByLabel('Имя пользователя').fill(buyer)
  await page.getByLabel('Пароль').fill(testPassword)
  await page.getByRole('button', { name: 'Войти' }).click()
  await expect(page).toHaveURL('/checkout')

  await page.getByLabel('Получатель').fill('Анна Смирнова')
  await page.getByLabel('Телефон').fill('+7 913 123-45-67')
  await page.getByRole('button', { name: 'Подтвердить заказ' }).click()

  await expect(page.getByText('Заказ оформлен. Спасибо!')).toBeVisible()
  await expect(page.getByRole('cell', { name })).toBeVisible()
})

test('менеджер подтверждает новый заказ', async ({ page }) => {
  await loginAs(page, manager, testPassword, '/manager/orders?status=new')
  const row = page.locator('.table tr').first()
  const number = await row.locator('td').first().innerText()
  await expect(row.locator("td.actions > button").first()).toHaveText("Подтвердить")
  await row.getByRole('button', { name: 'Подтвердить' }).click()

  const dialog = page.getByRole('dialog')
  await expect(dialog.getByLabel('Комментарий')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(row.getByRole('button', { name: 'Подтвердить' })).toBeFocused()
  await row.getByRole('button', { name: 'Подтвердить' }).click()
  await dialog.getByLabel('Комментарий').fill('Наличие проверено')
  await dialog.getByText('Применить').click()
  await expect(dialog).not.toBeVisible()
  await page.getByLabel('Статус').selectOption('confirmed')
  await expect(page.locator('.table tr', { hasText: number })).toContainText('Подтверждён')
})

test('покупатель не попадает в раздел менеджера', async ({ page }) => {
  await loginAs(page, buyer, testPassword)
  await page.goto('/manager/orders')
  await expect(page.getByRole('heading', { name: 'Нет доступа' })).toBeVisible()
})
