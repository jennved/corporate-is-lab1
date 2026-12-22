const ACCESS_KEY = 'shop-access'
const REFRESH_KEY = 'shop-refresh'

export const cookieMode = import.meta.env.VITE_COOKIE_AUTH === 'true' || location.protocol === 'https:'
let memoryAccess: string | null = null

export const tokens = {
  access: () => cookieMode ? memoryAccess : localStorage.getItem(ACCESS_KEY),
  refresh: () => cookieMode ? null : localStorage.getItem(REFRESH_KEY),
  save({ access, refresh }: { access: string; refresh?: string }) {
    if (cookieMode) {
      memoryAccess = access
      return
    }
    localStorage.setItem(ACCESS_KEY, access)
    if (refresh) localStorage.setItem(REFRESH_KEY, refresh)
  },
  clear() {
    memoryAccess = null
    localStorage.removeItem(ACCESS_KEY)
    localStorage.removeItem(REFRESH_KEY)
  },
}

if (cookieMode) tokens.clear()
