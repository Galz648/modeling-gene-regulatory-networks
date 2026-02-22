import { Chart } from 'chart.js/auto';
import {
    type func,
    type State,
    rk4
} from "../core.ts"
import { getOrThrow } from '../utils.ts';

interface Gene {
    k: number, // rate of creation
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
    from: Gene,
    to: Gene,
    action: "repression" | "activation"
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

const f2: func = (t: number, state: State): State => {
    const results: State = []
    for (const [i, interaction] of interactions.entries()) {
        console.log(`state: ${state}`)
        const from_count = getOrThrow(state, interaction.from.i - 1)
        const to_count = getOrThrow(state, interaction.to.i - 1)


        let coefficient = 0
        // function handle(action: Action) {
        if (interaction.action === "repression") {
            // here action is narrowed to "repression"
            coefficient = repressionCoefficient(from_count)
        } else {
            // here action is narrowed to "activation"
            coefficient = activationCoefficient(from_count)
        }
        const dGidt = coefficient * interaction.to.k - interaction.to.gamma * to_count

        results.push(dGidt)
    }

    // console.log(`G1: ${G1}, G2: ${G2}`)
    return results
}

const trajectory = rk4(f2, y0, 0, 1, 100)
// chart setup
const ctx = document.getElementById("myChart") as HTMLCanvasElement;

new Chart(ctx, {
    type: "line",

    data: {
        datasets: [{
            label: "G1(t)",
            data: trajectory.map(p => ({
                x: p.t,
                y: p.y[0]
            })),
            borderWidth: 1,
        },
        {
            label: "G2(t)",
            data: trajectory.map(p => ({
                x: p.t,
                y: p.y[1]
            })),
            borderWidth: 1,
        },
        {
            label: "G3(t)",
            data: trajectory.map(p => ({
                x: p.t,
                y: p.y[2]
            })),
            borderWidth: 1,
        }

        ]
    },
    options: {
        parsing: false,
        scales: {
            x: { type: "linear", position: "bottom" }
        }
    }
});




function activationCoefficient(activatorCount: number) {
    return (activatorCount ** params.n) / (params.c ** params.n + activatorCount ** params.n)
}

function repressionCoefficient(repressorCount: number) {

    return (params.c ** params.n) / (params.c ** params.n + repressorCount ** params.n)
}
