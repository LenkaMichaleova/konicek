import { describe, expect, it } from 'vitest'
import { horses, photoUrl } from './kone'

// Hlídá, že data v podklady/kone.json dávají smysl. Spouštěj po každém novém koni.
describe('data koní', () => {
  it('nějací koně tu jsou', () => {
    expect(horses.length).toBeGreaterThan(0)
  })

  it('id jsou unikátní a ve tvaru malá-písmena-bez-diakritiky', () => {
    const ids = horses.map((k) => k.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
  })

  it.each(horses.map((k) => [k.id, k] as const))('%s má vyplněné všechno potřebné', (_, kun) => {
    expect(kun.name.trim()).not.toBe('')
    expect(kun.breed.trim()).not.toBe('')
    expect(kun.bio.trim()).not.toBe('')
    expect(kun.age).toBeGreaterThan(0)
    expect(kun.distanceKm).toBeGreaterThan(0)
    expect(typeof kun.likesYou).toBe('boolean')
    expect(kun.interests.length).toBeGreaterThanOrEqual(1)
    expect(kun.interests.length).toBeLessThanOrEqual(3)
  })

  it.each(horses.map((k) => [k.id, k.photo] as const))('%s má existující obrázek', (_, photo) => {
    expect(photo).toMatch(/^kone\/[a-z0-9-]+\.svg$/)
    expect(photoUrl(photo)).toBeDefined()
  })
})
