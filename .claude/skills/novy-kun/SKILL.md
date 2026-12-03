---
name: novy-kun
description: Přidá do Koníčka nového koně (záznam v podklady/kone.json a portrét SVG ve stylu ostatních). Použij, když uživatelka chce nového koně, profil nebo „přidej koně…“.
---

# Nový kůň do stáje

Každý kůň má dvě části: **záznam** v `podklady/kone.json` a **portrét** `podklady/kone/<id>.svg`.
Aplikace si obojí načte sama (`src/data/kone.ts`), v kódu se nic dalšího neupravuje.

## 1. Zjisti, jaký kůň to má být

Co uživatelka neřekla, doplň vlastním vtipným návrhem. Když se ptáš, tak **nejvýš 5 otázek
najednou** s očíslovanými možnostmi a tvým doporučením. Typicky stačí:

1. Jméno a plemeno (klidně ujeté, např. „Houpací kůň“, „Jednorožec (startup)“)
2. Povaha a vtip, na kterém profil stojí (z toho vznikne bio a zájmy)
3. Líbí se uživatelce zpátky (`likesYou`), tedy bude shoda?
4. Barva srsti a hřívy a jeden poznávací doplněk (brýle, věneček, čelenka…)

## 2. Záznam v `podklady/kone.json`

Přidej objekt na konec pole. Tvar (viz typ `Horse` v `src/data/kone.ts`):

```json
{
  "id": "jmeno-bez-diakritiky",
  "name": "Jméno",
  "age": 5,
  "breed": "Plemeno",
  "distanceKm": 12,
  "likesYou": true,
  "bio": "Jedna dvě věty v první osobě, vtipně, česky. Koňské slovní hříčky vítány.",
  "interests": ["zájem", "zájem", "zájem"],
  "photo": "kone/jmeno-bez-diakritiky.svg"
}
```

- `id`: malá písmena, číslice a pomlčky, unikátní. `photo` musí odpovídat `id`.
- `interests`: 1 až 3 krátké štítky malými písmeny (vejdou se na kartu do jednoho, max. dvou řádků).
- `bio`: max. ~90 znaků (nejdelší dnešní má 78), jinak se na malém mobilu karta přeplní.
- `distanceKm`: kladné číslo, pod 1 se zobrazí v metrech (`0.2` → „200 m od tebe“).

## 3. Portrét `podklady/kone/<id>.svg`

**Začni kopií existujícího portrétu** (`podklady/kone/bara.svg` je dobrá šablona) a uprav ji, ať
všichni koně vypadají jako jedna rodina. Zachovej:

- `viewBox="0 0 600 800"` a `width="600" height="800"` (poměr 3 : 4)
- vrstvy odspodu: pozadí s lineárním přechodem (`#bg`) → světlé „slunce“ a bublinky → dva kopce
  dole → hříva za krkem → krk → uši → hlava (cesta je i v `<clipPath id="head">`) → lysina →
  nozdry s pusou (elipsa ořezaná na hlavu) → tvářičky → oči → ofina → doplněk
- obličej (oči ~y 388, pusa ~y 650) drž na místě: karta fotku ořezává s ohledem na tuhle polohu
- jemné, teplé a pastelové barvy. **Žádný fialový přechod.** Tmavé obrysy a detaily `#2a2230`.

Změň barvy srsti, hřívy a pozadí a nakresli vlastní doplněk, ať je kůň na první pohled poznat.
Do SVG nepiš žádné skripty ani odkazy na vnější soubory.

## 4. Ověř to

1. `npm test`: test `src/data/kone.test.ts` hlídá unikátní `id`, vyplněná pole a existenci obrázku.
2. Ukaž kartu v náhledu (`npm run dev`, tlačítkem ✕ dolistuj na nového koně) a pošli
   uživatelce snímek. Zkontroluj, že se text vejde i na šířku mobilu (375 px).
