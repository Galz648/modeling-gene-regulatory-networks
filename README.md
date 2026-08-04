# modeling-gene-regulatory-networks

To install dependencies:

```bash
bun install
```

To run the chart server:

```bash
bun run start
```

Or equivalently:

```bash
bun --hot ./server.ts
```

Then open the URL Bun prints (usually `http://localhost:3000`). The page loads `index.html` → `src/main.ts`, which runs the selected lesson on the canvas.

To switch lessons, change the import in `src/main.ts`:

```ts
import { lesson } from "./repression-hill-function.ts"
```

Typecheck:

```bash
bun run typecheck
```

This project was created using `bun init` in bun v1.2.19. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
