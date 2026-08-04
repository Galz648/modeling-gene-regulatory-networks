import type { Lesson } from "./lesson.ts"
import { Chart } from 'chart.js/auto';
import {
    type func,
    type State,
    rk4
} from "./core.ts"
import { getOrThrow } from './utils.ts';

interface Gene {
    k: number // rate of creation
    gamma: number // rate of decay
    i: number
}

type Action = "repression" | "activation"

const params = {
    n: 9,
    c: 1,
}

const G1: Gene = {
    i: 1,
    k: 0.5,
    gamma: 0.1,
}

const G2: Gene = {
    k: 0.5,
    gamma: 0.1,
    i: 2
}

const G3: Gene = {
    k: 0.5,
    gamma: 0.1,
    i: 3
}

interface Interaction {
    from: Gene
    to: Gene
    action: Action
}

const y0: State = [0, 0, 0]
const interactions: Interaction[] = [
    {
        from: G3,
        to: G1,
        action: 'repression'
    },
    {
        from: G1,
        to: G2,
        action: 'activation'
    },
    {
        from: G2,
        to: G3,
        action: 'activation'
    }
]

function activationCoefficient(activatorCount: number) {
    return (activatorCount ** params.n) / (params.c ** params.n + activatorCount ** params.n)
}

function repressionCoefficient(repressorCount: number) {
    return (params.c ** params.n) / (params.c ** params.n + repressorCount ** params.n)
}

const f2: func = (_t: number, state: State): State => {
    const results: State = []
    for (const interaction of interactions) {
        console.log(`state: ${state}`)
        const from_count = getOrThrow(state, interaction.from.i - 1)
        const to_count = getOrThrow(state, interaction.to.i - 1)

        const coefficient = interaction.action === "repression"
            ? repressionCoefficient(from_count)
            : activationCoefficient(from_count)

        const dGidt = coefficient * interaction.to.k - interaction.to.gamma * to_count
        results.push(dGidt)
    }

    return results
}

export const lesson: Lesson = {
    name: "oscillator",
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
                },
                {
                    label: "G3(t)",
                    data: trajectory.map(p => ({
                        x: p.t,
                        y: getOrThrow(p.y, 2)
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
