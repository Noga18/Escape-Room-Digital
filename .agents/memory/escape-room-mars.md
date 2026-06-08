---
name: Mars mission design
description: How the Mars periodic-table memory game works and why it's built this way
---

## Mars Mission: 3-Zone Drag-and-Drop

The original design doc (PDF page 9) shows the Mars mission as a **memory game** with three distinct zones:
1. **Reference grid** (top) — the correct arrangement shown permanently (originally a timed "open fridge" that becomes hidden)
2. **Target grid** (middle) — empty slots where players drag elements from the pool
3. **Options pool** (bottom) — the scrambled elements to be placed

## Implementation decisions

- **Reference is always visible** (unlike the original timed "fridge"). The reference and target grids sit side-by-side (`flex flex-row`) so students can copy directly.
- **Atomic numbers hidden** from all cards (reference, target, and pool) — only the symbol (e.g., H, He) and element name are shown. The student explicitly asked to match the reference image exactly, so showing it permanently helps them copy the layout.
- **Drag + click** support: both `draggable` on pool items and `onClick` on slots (to remove) and pool items (to auto-place in first empty slot). This makes the game accessible on both desktop and touch devices.
- **Grid layout matches `round.cols`** from `gameData.ts`, so each round has its own correct column structure.
- **State shape**: `grid: (ElementItem|null)[]` — the index IS the slot position. Correctness is checked by `grid.every((item, i) => item && item.s === round.elements[i].s)`.
- **Hover feedback**: slots highlight when dragging over them.

## Why this changed from the old Reorder.Group

The old `framer-motion` `Reorder.Group` only supported 1D reordering (list, not grid). The design requires a 2D grid with a separate pool. The new HTML5 `draggable` API + `onDrop` handlers provide this natively.
