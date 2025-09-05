import { useLocation } from 'react-router'

export function useAppContainer() {
  const { pathname } = useLocation()

  return {
    isHome: pathname === '/',
    isNotFound: pathname === '/not-found',
  }
}
