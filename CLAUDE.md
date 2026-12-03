# Koníček 🐴: Tinder pro koně

Frontendová seznamka pro koně (bez backendu, bez přihlašování). Zadání: `podklady/brief.md`,
skica obrazovek: `podklady/skica.png`, data: `podklady/kone.json`, obrázky: `podklady/kone/*.svg`.

## Příkazy

- `npm run dev`: vývojový server
- `npm run build`: typová kontrola (`tsc -b`) a produkční build
- `npm test`: testy (Vitest, jednorázově), `npm run test:watch` ve sledovacím režimu
- `npm run lint`: oxlint
- `npm run format`: Prettier na celý projekt

## Nasazení

- Repozitář: `origin` = https://github.com/LenkaMichaleova/konicek (sem se pushuje),
  `upstream` = původní workshop `sergejkurbanov/ai-jam-2` (jen pro checkpointy, nepushovat).
- Každý push do `main` spustí `.github/workflows/deploy.yml`: lint, testy, build a nasazení na
  https://lenkamichaleova.github.io/konicek/ (GitHub Pages, zdroj „GitHub Actions“).
- `base: './'` ve `vite.config.ts`: relativní cesty, proto nepoužívej navigaci přes cesty
  (`/shody`), jen kotvy (`#shody`).
- Build pod cestou `/konicek/` jde vyzkoušet lokálně: konfigurace `konicek-build` v
  `.claude/launch.json` (`npm run preview -- --base /konicek/`).

## Stack (od tech leada, neměnit)

- React 19 + TypeScript + Vite, balíčky jen přes **npm**
- Tailwind CSS v4 (plugin `@tailwindcss/vite`, téma v `src/index.css` přes `@theme`)
- `motion` na animace a tahání karet
- Vitest na testy logiky (soubory `src/**/*.test.ts`)
- **Žádné další runtime knihovny bez domluvy.** (Prettier je jen dev nástroj na formátování.)

## Design

- Paleta „seno a mrkev“: krémová (`seno-*`), oranžová (`mrkev-*`), hnědá (`kopyto-*`).
  Barvy používej přes tyto tokeny, ne natvrdo zapsané hex hodnoty.
- Font: **Baloo 2** (kulatý, hravý), načítá se z Google Fonts v `index.html`.
  Nový font vždy ověř na všech českých znacích (áčďéěíňóřšťúůýž i velkých). Fredoka a Sniglet
  vypadají podobně, ale č, ď, ě, ň, ř, ť, ů nemají.
- **Žádný fialový gradient**, žádný „AI vzhled“. Hravé, vtipné, česky, klidně koňské slovní hříčky.
- Mobile-first, na mobilu přes celou šířku. Na počítači musí vypadat dobře taky.
  Ověřuj na 320×568 (iPhone SE), mobilu na šířku a s písmem zvětšeným na 200 %.
  - Stránka má jen **minimální** výšku obrazovky. Když se obsah nevejde, stránka se posune;
    karta nesmí nikdy oříznout text. Karty proto leží přes sebe v jedné buňce mřížky
    (`col-start-1 row-start-1`), ne přes `absolute`.
  - Varianta `nizky:` (výška do 700 px) zmenšuje písmo a mezery na malých mobilech.
- Přístupnost: ovládání klávesnicí, popisky pro čtečky, respektovat `prefers-reduced-motion`.
  - **Kontrast WCAG AA**: na oranžové (`mrkev-400/500`) piš **hnědě** (`kopyto-900`), nikdy bíle
    (bílá na oranžové má jen 2,9 : 1). Oranžový text, odkazy při najetí a razítka dělej
    v `mrkev-700`. Dvojice barev hlídá `src/lib/contrast.test.ts`; novou kombinaci tam přidej.
  - Rámeček fokusu je globální (`:focus-visible` v `index.css`), v komponentách ho neopakuj.

## Rozhodnutí z domluvy

- Postupujeme **po krocích workshopu** (viz tabulka v `README.md`) a po každém kroku se zastavíme
  a výsledek ukážeme.
- Tlačítko „Napsat zprávu“ v okně shody zatím jen zavře okno (kůň už je ve shodách).
- „Začít znovu“ (po projetí všech koní) vynuluje jen viděné koně, **shody zůstávají**.
- Z bonusů má přednost **falešný chat** (kůň odpovídá náhodnými „Íhaha!“ hláškami).

## Kde co je

- `src/data/kone.ts`: typ `Horse`, načtení `podklady/kone.json` a URL obrázků (přes
  `import.meta.glob`). **Jediný zdroj dat jsou `podklady/`**, nekopíruj je jinam.
- `src/lib/format.ts`: české formátování čísel, vzdálenosti a věku (1 rok, 3 roky, 6 let).
- `src/lib/stado.ts`: čistá logika seznamky (rozhodnutí, shody, restart) a paměť
  v `localStorage` pod klíčem `konicek:stado:v1`. Ukládají se jen `id` koní.
- `src/lib/swipe.ts`: kdy se tah kartou počítá jako ano/ne (vzdálenost a rychlost švihnutí).
- `src/components/`: `Header`, `HorseCard`, `SwipeCard` (tahání přes `motion`),
  `DecisionButtons` (✕ / ♥), `MatchDialog` (nativní `<dialog>`), `OutOfHorses`,
  `MatchesScreen` (seznam shod s prázdným stavem).
- `src/lib/route.ts`: dvě obrazovky přes kotvu v adrese (`#shody`), bez router knihovny.
  Funguje tlačítko Zpět v prohlížeči. Po přepnutí se přesouvá fokus (nadpis / tlačítko Shody).
  Sdílené třídy tlačítek jsou v `styles.ts`.
- Šipky ← → obsluhuje `App.tsx`. Animace respektují „omezit animace“ přes
  `<MotionConfig reducedMotion="user">`.
- Design tokeny v `src/index.css` (`@theme`): barvy, `rounded-karta`, `shadow-karta`,
  `shadow-tlacitko`. Tlustý hnědý obrys a „nakreslený“ stín je podpis vzhledu.
- Nový kůň: skill `novy-kun` (`.claude/skills/novy-kun/SKILL.md`).

## Konvence

- Texty v UI česky. Kód (názvy proměnných, typů) může být anglicky nebo česky, ale konzistentně
  v rámci souboru.
- Logiku (swipe, shody, ukládání) drž v čistých funkcích mimo komponenty, ať jde testovat.
- Po úpravě souboru ho hook v `.claude/settings.json` automaticky naformátuje Prettierem.
