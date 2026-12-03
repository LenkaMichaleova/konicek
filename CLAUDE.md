# Koníček 🐴: Tinder pro koně

Frontendová seznamka pro koně (bez backendu, bez přihlašování). Zadání: `podklady/brief.md`,
skica obrazovek: `podklady/skica.png`, data: `podklady/kone.json`, obrázky: `podklady/kone/*.svg`.

## Příkazy

- `npm run dev`: vývojový server
- `npm run build`: typová kontrola (`tsc -b`) a produkční build
- `npm test`: testy (Vitest, jednorázově), `npm run test:watch` ve sledovacím režimu
- `npm run lint`: oxlint
- `npm run format`: Prettier na celý projekt

## Stack (od tech leada, neměnit)

- React 19 + TypeScript + Vite, balíčky jen přes **npm**
- Tailwind CSS v4 (plugin `@tailwindcss/vite`, téma v `src/index.css` přes `@theme`)
- `motion` na animace a tahání karet
- Vitest na testy logiky (soubory `src/**/*.test.ts`)
- **Žádné další runtime knihovny bez domluvy.** (Prettier je jen dev nástroj na formátování.)

## Design

- Paleta „seno a mrkev“: krémová (`seno-*`), oranžová (`mrkev-*`), hnědá (`kopyto-*`).
  Barvy používej přes tyto tokeny, ne natvrdo zapsané hex hodnoty.
- Font: **Fredoka** (kulatý, hravý), načítá se z Google Fonts v `index.html`.
- **Žádný fialový gradient**, žádný „AI vzhled“. Hravé, vtipné, česky, klidně koňské slovní hříčky.
- Mobile-first, na mobilu přes celou šířku. Na počítači musí vypadat dobře taky.
- Přístupnost: ovládání klávesnicí, popisky pro čtečky, respektovat `prefers-reduced-motion`.

## Rozhodnutí z domluvy

- Postupujeme **po krocích workshopu** (viz tabulka v `README.md`) a po každém kroku se zastavíme
  a výsledek ukážeme.
- Tlačítko „Napsat zprávu“ v okně shody zatím jen zavře okno (kůň už je ve shodách).
- Z bonusů má přednost **falešný chat** (kůň odpovídá náhodnými „Íhaha!“ hláškami).

## Konvence

- Texty v UI česky. Kód (názvy proměnných, typů) může být anglicky nebo česky, ale konzistentně
  v rámci souboru.
- Logiku (swipe, shody, ukládání) drž v čistých funkcích mimo komponenty, ať jde testovat.
- Po úpravě souboru ho hook v `.claude/settings.json` automaticky naformátuje Prettierem.
