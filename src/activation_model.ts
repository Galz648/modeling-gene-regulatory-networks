import type { Lesson } from "./lesson.ts"
import {
    type func,
    type State,
    rk4
} from "./core.ts"
import { getOrThrow } from './utils.ts';
import { plotTrajectory } from "./plot.ts"

const params = {
    k_1: 0.5,
    gamma_1: 0.1,
    k2: 0.5,
    gamma_2: 0.05,
    n: 5,
    c: 5
}
const y0: State = [0, 0] // G1, G2

const f2: func = (_t: number, ys: State) => {
    const G1 = getOrThrow(ys, 0)
    const G2 = getOrThrow(ys, 1)
    const hill_function_expression: number = (G1 ** params.n / (params.c ** params.n + G1 ** params.n))
    const dG1dt = params.k_1 - params.gamma_1 * G1
    const dG2dt = hill_function_expression * params.k2 - params.gamma_2 * G2

    console.log(`G1: ${G1}, G2: ${G2}`)
    return [dG1dt, dG2dt]
}

export const lesson: Lesson = {
    name: "activation-hill-function",
    run(canvas) {
        const trajectory = rk4(f2, y0, 0, 1, 200)
        plotTrajectory(canvas, trajectory, ["G1(t)", "G2(t)"])
    }
}
