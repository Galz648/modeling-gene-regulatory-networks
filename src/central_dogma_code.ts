import type { Lesson } from "./lesson.ts"
import {
    type func,
    type State,
    rk4
} from "./core.ts"
import { getOrThrow } from './utils.ts';
import { plotTrajectory } from "./plot.ts"

// 1 gene simulation — creation and degradation of mRNA and proteins via ODEs

const y0: State = [0, 0] // mrna, protein

const k_m = 0.2
const gamma_m = 0.05
const k_p = 1
const gamma_p = 1

const f1: func = (_t: number, ys: State): State => {
    return [
        k_m - gamma_m * getOrThrow(ys, 0),
        k_p - gamma_p * getOrThrow(ys, 1),
    ]
}

export const lesson: Lesson = {
    name: "central-dogma",
    run(canvas) {
        const trajectory = rk4(f1, y0, 1, 1, 100)
        plotTrajectory(canvas, trajectory, ["mrna(t)", "protein(t)"])
    }
}
