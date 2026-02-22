import { Chart } from 'chart.js/auto';
import {
    type func,
    type State,
    rk4
} from "../core.ts"
// 1 gene simulation
// Here we model the creation and degradation of mrna, and proteins, 
// using ordinary different equations

// initial conditions
const y0 = [0, 0] // mrna, protein (y0 is a convention)

// parameters of the differential equation
const k_m = 0.2
const gamma_m = 0.05
const k_p = 1
const gamma_p = 1


const params: number[] = [k_m, gamma_m, k_p, gamma_p]


const f1: func = (t: number, ys: number[]): State => {
    // these two represent the right side of the differential equations, governing the creation and degradation of mrnas and proteins
    return [k_m - gamma_m * ys[0], k_p - gamma_p * ys[1]]
}
const trajectory = rk4(f1, y0, 1, 1, 100)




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




