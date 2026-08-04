import type { Lesson } from "./lesson.ts"
import { Chart } from 'chart.js/auto';
import {
    type func,
    type State,
    rk4
} from "./core.ts"
import { getOrThrow } from './utils.ts';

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
