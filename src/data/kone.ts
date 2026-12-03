import data from '../../podklady/kone.json'

/** Jeden kůň tak, jak je uložený v `podklady/kone.json`. */
export interface Horse {
  id: string
  name: string
  age: number
  breed: string
  distanceKm: number
  likesYou: boolean
  bio: string
  interests: string[]
  /** Cesta k obrázku relativně k `podklady/`, např. `kone/bara.svg`. */
  photo: string
}

// Vite obrázky zpracuje při buildu (otisk v názvu, správná cesta i na GitHub Pages).
const photoUrls = import.meta.glob<string>('../../podklady/kone/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})

/** Vrátí URL obrázku koně, nebo `undefined`, když soubor neexistuje. */
export function photoUrl(photo: string): string | undefined {
  return photoUrls[`../../podklady/${photo}`]
}

export const horses: Horse[] = data
