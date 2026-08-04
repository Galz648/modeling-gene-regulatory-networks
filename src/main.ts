import { lesson } from "./repression-hill-function.ts"

const title = document.getElementById("lesson-title")
if (!(title instanceof HTMLHeadingElement)) {
    throw new Error("Expected an h1#lesson-title in index.html")
}
title.textContent = lesson.name

const canvas = document.getElementById("myChart")
if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error("Expected a canvas#myChart in index.html")
}

lesson.run(canvas)
