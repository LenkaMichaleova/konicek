import { useCallback, useEffect, useState } from 'react'

/** Obrazovky aplikace. Router knihovnu nepotřebujeme, stačí kotva v adrese. */
export type View = 'swipe' | 'shody'

const HASH_SHODY = '#shody'

/** Z kotvy v adrese pozná obrazovku. Cokoli neznámého = seznamka. */
export function viewFromHash(hash: string): View {
  return hash === HASH_SHODY ? 'shody' : 'swipe'
}

/** Adresa (bez domény) pro danou obrazovku; zachová cestu i parametry. */
export function urlForView(view: View, location: Pick<Location, 'pathname' | 'search'>): string {
  return location.pathname + location.search + (view === 'shody' ? HASH_SHODY : '')
}

/**
 * Aktuální obrazovka a přepínání mezi nimi. Každé přepnutí je záznam v historii,
 * takže funguje tlačítko Zpět v prohlížeči i gesto zpět na mobilu.
 * `navigated` říká, jestli už uživatelka přepnula (a má se tedy přesunout fokus).
 */
export function useView(): { view: View; setView: (view: View) => void; navigated: boolean } {
  const [view, setViewState] = useState<View>(() => viewFromHash(window.location.hash))
  const [navigated, setNavigated] = useState(false)

  useEffect(() => {
    const sync = () => {
      setViewState(viewFromHash(window.location.hash))
      setNavigated(true)
    }
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  const setView = useCallback((next: View) => {
    if (viewFromHash(window.location.hash) === next) return
    window.history.pushState(null, '', urlForView(next, window.location))
    setViewState(next)
    setNavigated(true)
  }, [])

  return { view, setView, navigated }
}
