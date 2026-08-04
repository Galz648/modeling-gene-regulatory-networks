import { lesson } from "./repression-hill-function.ts"

const canvas = document.getElementById("myChart")
if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error("Expected a canvas#myChart in index.html")
}

lesson.run(canvas)
