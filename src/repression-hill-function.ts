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
    gamma_1: 0.1,
    k2: 0.9,
    gamma_2: 0.1,
    n: 4,
    c: 1,
}
const y0: State = [0, 0] // G1, G2

const f2: func = (_t: number, ys: State) => {
    const G1 = getOrThrow(ys, 0)
    const G2 = getOrThrow(ys, 1)
    const hill_function_expression: number = (params.c ** params.n / (G1 + params.c ** params.n))
    const dG1dt = params.k_1 - params.gamma_1 * G1
    const dG2dt = hill_function_expression * params.k2 - params.gamma_2 * G2

    console.log(`G1: ${G1}, G2: ${G2}`)
    return [dG1dt, dG2dt]
}

export const lesson: Lesson = {
    name: "repression-hill-function",
    run(canvas) {
        const trajectory = rk4(f2, y0, 0, 1, 100)
        plotTrajectory(canvas, trajectory, ["G1(t)", "G2(t)"])
    }
}
