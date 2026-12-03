import { describe, expect, it } from 'vitest'
import { swipeDecision } from './swipe'

describe('swipeDecision', () => {
  it('pomalý dlouhý tah doprava = ano, doleva = ne', () => {
    expect(swipeDecision(150, 0)).toBe(true)
    expect(swipeDecision(-150, 0)).toBe(false)
  })

  it('krátký pomalý tah = nic, karta se vrátí', () => {
    expect(swipeDecision(60, 100)).toBeNull()
    expect(swipeDecision(-60, -100)).toBeNull()
  })

  it('rychlé švihnutí platí i na kratší vzdálenost', () => {
    expect(swipeDecision(70, 900)).toBe(true)
    expect(swipeDecision(-70, -900)).toBe(false)
  })

  it('drobné rychlé cuknutí se nepočítá', () => {
    expect(swipeDecision(15, 2000)).toBeNull()
  })

  it('švihnutí proti směru tahu se nepočítá (uživatelka si to rozmyslela)', () => {
    expect(swipeDecision(80, -900)).toBeNull()
  })

  it('o dlouhém tahu rozhoduje směr, i když na konci cukne zpátky', () => {
    expect(swipeDecision(200, -900)).toBe(true)
  })
})
