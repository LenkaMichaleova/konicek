import { describe, expect, it } from 'vitest'
import { urlForView, viewFromHash } from './route'

describe('viewFromHash', () => {
  it('#shody otevře seznam shod', () => {
    expect(viewFromHash('#shody')).toBe('shody')
  })

  it.each(['', '#', '#neco', '#Shody', '#shody/bara'])('„%s“ vede na seznamku', (hash) => {
    expect(viewFromHash(hash)).toBe('swipe')
  })
})

describe('urlForView', () => {
  const loc = { pathname: '/ai-jam-2/', search: '?ref=jam' }

  it('zachová cestu (důležité pro GitHub Pages) i parametry', () => {
    expect(urlForView('shody', loc)).toBe('/ai-jam-2/?ref=jam#shody')
    expect(urlForView('swipe', loc)).toBe('/ai-jam-2/?ref=jam')
  })

  it('seznamka nemá v adrese žádnou kotvu', () => {
    expect(urlForView('swipe', { pathname: '/', search: '' })).toBe('/')
  })
})
