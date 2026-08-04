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

        new Chart(canvas, {
            type: "line",
            data: {
                datasets: [{
                    label: "mrna(t)",
                    data: trajectory.map(p => ({
                        x: p.t,
                        y: getOrThrow(p.y, 0)
                    })),
                    borderWidth: 1,
                },
                {
                    label: "protein(t)",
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
