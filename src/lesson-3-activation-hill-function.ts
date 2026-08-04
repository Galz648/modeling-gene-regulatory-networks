import type { Lesson } from "./lesson.ts"
import {
    type func,
    type State,
    rk4
} from "./core.ts"
import { getOrThrow } from './utils.ts';
import { plotTrajectory } from "./plot.ts"

const params = {
    k_1: 1,
    gamma_1: 1,
    k2: 1,
    gamma_2: 1,
    c_n: 1
}

const f: func = (_t: number, ys: State): State => {
    return [
        params.k_1 - params.gamma_1 * getOrThrow(ys, 0),
        params.k2 - params.gamma_2 * getOrThrow(ys, 1),
    ]
}

export const lesson: Lesson = {
    name: "lesson-3-activation-hill-function",
    run(canvas) {
        const trajectory = rk4(f, [0, 0], 0, 1, 100)
        plotTrajectory(canvas, trajectory, ["mrna(t)", "protein(t)"])
    }
}
