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
bun --hot ./entry.ts
```

Then open the URL Bun prints (usually `http://localhost:3000`). The page loads `index.html`, which mounts a Chart.js canvas and runs the lesson script.

To switch lessons, change the script `src` in `index.html`, for example:

```html
<script type="module" src="./src/repression-hill-function.ts"></script>
```

This project was created using `bun init` in bun v1.2.19. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
