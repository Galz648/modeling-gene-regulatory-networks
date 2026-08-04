import type { Lesson } from "./lesson.ts"
import { Chart } from 'chart.js/auto';
import {
    type func,
    type State,
    rk4
} from "./core.ts"
import { getOrThrow } from './utils.ts';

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

        new Chart(canvas, {
            type: "line",
            data: {
                datasets: [{
                    label: "G1(t)",
                    data: trajectory.map(p => ({
                        x: p.t,
                        y: getOrThrow(p.y, 0)
                    })),
                    borderWidth: 1,
                },
                {
                    label: "G2(t)",
                    data: trajectory.map(p => ({
                        x: p.t,
                        y: getOrThrow(p.y, 1)
                    })),
                    borderWidth: 1,
                }]
            },
            options: {
                parsing: false,
                scales: {
                    x: { type: "linear", position: "bottom" }
                }
            }
        });
    }
}
