import { Chart } from "chart.js/auto";
import type { State } from "./core.ts";
import { getOrThrow } from "./utils.ts";

export type TrajectoryPoint = { t: number; y: State };

/** Shared Chart.js line plot for rk4 trajectories. */
export function plotTrajectory(
    canvas: HTMLCanvasElement,
    trajectory: TrajectoryPoint[],
    labels: string[],
) {
    new Chart(canvas, {
        type: "line",
        data: {
            datasets: labels.map((label, seriesIndex) => ({
                label,
                data: trajectory.map((p) => ({
                    x: p.t,
                    y: getOrThrow(p.y, seriesIndex),
                })),
                borderWidth: 1,
            })),
        },
        options: {
            parsing: false,
            scales: {
                x: { type: "linear", position: "bottom" },
            },
        },
    });
}
