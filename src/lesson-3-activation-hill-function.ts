import { Chart } from 'chart.js/auto';
import {
    type func,
    type State,
    rk4
} from "../utils.ts"


const params = {
    k_1: 1,
    gamma_1: 1,
    k2: 1,
    gamma_2: 1,
    c_n: 1
}


// type func_with_params = ()
// const f2 = (t: number, ys: number[]): State => {
//     return []
// }

const trajectory = rk4(f2, y0, 0, 1, 100)
// chart setup
const ctx = document.getElementById("myChart") as HTMLCanvasElement;

new Chart(ctx, {
    type: "line",
    data: {
        datasets: [{
            label: "mrna(t)",
            data: trajectory.map(p => ({
                x: p.t,
                y: p.y[0]
            })),
            borderWidth: 1,
        },
        {
            label: "protein(t)",
            data: trajectory.map(p => ({
                x: p.t,
                y: p.y[1]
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




