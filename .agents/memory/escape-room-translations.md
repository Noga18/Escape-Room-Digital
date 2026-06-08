---
name: Space Escape Room translation architecture
description: How game content is split between UI string translations and game data translations in the escape-room artifact.
---

# Space Escape Room translation architecture

## Rule
Game content (questions, scenarios, clues, hint texts) lives in `gameTranslations.ts` as the `gameContent` export. UI string keys (button labels, placeholders, section headers) live in `translations.ts`. Never mix them.

**Why:** The `t()` function only returns strings and is typed against `keyof typeof translations['en']`. Array-typed game data (Jupiter questions, Uranus scenarios, Neptune clues) cannot be returned by `t()`, so they live in a separate `gameContent` export.

## How to apply
- Planet pages import `getGameContent(language)` from `gameTranslations.ts` to get per-language arrays and hint texts.
- Planet pages import `{ t, language }` from `useLanguage()` for UI string labels.
- `sheepKeys`, `colorKeys`, `woolKeys`, `ageKeys` are exported from `gameTranslations.ts` as English keys. Neptune's Select `value` props use these English keys for comparison against `neptuneSolution`; only the display label is translated via `gameContent[language].neptune.colors[key]`.
- `getGameContent(language)` has a fallback to `gameContent.en` for safety.
