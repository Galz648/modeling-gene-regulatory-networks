# Session — lesson exports & generators

Date: 2026-08-04

## Goal
Make every lesson a real pluggable module, and practice generators by turning ODE/data production into `yield`-based drivers.

## Tasks

### 1. Lesson interface on every lesson file
- [x] Finalize `Lesson` in `src/lesson.ts` (`run(canvas)` return type, optional `name`)
- [x] Move Chart + simulation side effects out of top-level into `lesson.run(canvas)`
- [x] Export `export const lesson: Lesson` from:
  - [x] `repression-hill-function.ts`
  - [x] `activation_model.ts`
  - [x] `central_dogma_code.ts`
  - [x] `lesson-2-central-dogma.ts`
  - [x] `lesson-3-activation-hill-function.ts`
  - [x] `oscillator.ts`
- [x] Keep `main.ts` as the only browser entry: change one import path to switch lessons
- [x] Align canvas id (`myChart`) between `index.html` and `main.ts`

### 2. Turn data generation into generators
- [ ] Refactor `rk4` (or a thin wrapper) to a generator that `yield`s `{ t, y }` each step instead of building a full `trajectory` array
- [ ] Lesson `run` becomes a driver: `for (const point of simulate(...)) { ... }` (or collect for Chart.js)
- [ ] Practice early stop / finite iteration (`steps`, `break`, or `return` from generator)
- [ ] Optional: separate “physics” generator from “chart update” consumer so the driver is obvious

### 3. Cleanup / quality bar for next session
- [ ] Fix remaining `tsc` errors (unchecked index access via tuples or `getOrThrow`)
- [ ] Delete or archive duplicate lesson copies if any linger outside `src/`
- [ ] Update README: `bun run start`, switch lesson via `main.ts` import, `bun run typecheck`

## Done when
- Switching lessons = one import in `main.ts`
- Simulation data comes from a generator driven by the lesson
- `bun run typecheck` is clean for the files you touched
