import { queryOptions } from '@tanstack/react-query'
import { data, redirect } from 'react-router'
import { api, cookieApi, csrfHeaders, refreshAccessToken, setSessionExpiredHandler, toApiError, type Me } from '../api/client'
import { guestCart } from '../cart/guestCart'
import { queryClient } from '../queryClient'
import { tokens, cookieMode } from './tokens'

export const meQuery = () =>
  queryOptions({
    queryKey: ['me'],
    queryFn: async (): Promise<Me | null> => {
      if (!tokens.access() && !tokens.refresh()) {
        if (!cookieMode || !(await refreshAccessToken())) return null
      }
      const { data, error, response } = await api.GET('/api/auth/me/')
      if (response.status === 401) return null
      if (error) throw toApiError(response, error)
      return data
    },
    staleTime: Infinity,
  })

export const priceChanges = () => queryOptions({
  queryKey: ['priceChanges'],
  queryFn: () => [] as { name: string; before: string; after: string }[],
  staleTime: Infinity,
  gcTime: Infinity,
})

function resetUserData() {
  queryClient.removeQueries({ queryKey: ['priceChanges'] })
  queryClient.setQueryData(meQuery().queryKey, null)
  queryClient.removeQueries({ queryKey: ['cart'] })
  queryClient.removeQueries({ queryKey: ['orders'] })
}

setSessionExpiredHandler(resetUserData)

export async function login(username: string, password: string) {
  const { data, error, response } = cookieMode
    ? await cookieApi.POST('/api/auth/login/', { body: { username, password }, headers: await csrfHeaders() })
    : await api.POST('/api/auth/token/', {
    body: { username, password },
  })
  // в схеме у /api/auth/token/ не описаны ответы с ошибкой, поэтому error имеет тип never:
  // проверяем наличие данных
  if (!data) {
    throw response.status === 401
      ? toApiError(response, { detail: 'Неверное имя пользователя или пароль' })
      : toApiError(response, error)
  }
  tokens.save(data)
  queryClient.removeQueries({ queryKey: ['priceChanges'] })
  queryClient.removeQueries({ queryKey: ['cart'] })
  const items = guestCart.items()
  if (items.length > 0) {
    const merged = await api.POST('/api/cart/merge/', {
      body: { items: items.map((item) => ({ product: item.product_id, quantity: item.quantity })) },
    })
    if (!merged.data) {
      await logout()
      throw toApiError(merged.response, merged.error)
    }
    const changes = merged.data.items.flatMap(item => {
      const before = items.find(guest => guest.product_id === item.product_id)?.price
      return before && before !== item.price ? [{ name: item.name, before, after: item.price }] : []
    })
    queryClient.setQueryData(priceChanges().queryKey, changes)
    queryClient.setQueryData(['cart'], merged.data)
    guestCart.clear()
  }
  await queryClient.invalidateQueries({ queryKey: meQuery().queryKey })
}

export async function register(body: { username: string; email: string; password: string }) {
  const { error, response } = await api.POST('/api/auth/register/', { body })
  if (error) throw toApiError(response, error)
  await login(body.username, body.password)
}

export async function logout() {
  if (cookieMode) {
    const { response, error } = await cookieApi.POST('/api/auth/logout/', { headers: await csrfHeaders() })
    if (!response.ok) throw toApiError(response, error)
  }
  tokens.clear()
  resetUserData()
}

// Загрузчики маршрутов: проверка выполняется до отрисовки страницы, без «мигания»
export async function requireUser(request: Request): Promise<Me> {
  const me = await queryClient.ensureQueryData(meQuery())
  if (!me) {
    const url = new URL(request.url)
    throw redirect(`/login?next=${encodeURIComponent(url.pathname + url.search)}`)
  }
  return me
}

export async function requireManager(request: Request): Promise<Me> {
  const me = await requireUser(request)
  if (!me.is_manager) throw data('Раздел только для менеджеров магазина', { status: 403 })
  return me
}
