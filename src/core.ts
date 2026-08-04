import { getOrThrow } from "../utils.ts";


export type State = number[]
// export type State = number[]; // #mrns, #proteins
export type func = (t: number, y: State) => State
export type func_extended = () => State

export function rk4(
    f: func,
    y0: State,
    t0: number,
    dt: number,
    steps: number
) {
    let t = t0;
    let y = [...y0];

    const trajectory: { t: number; y: State }[] = [];

    for (let i = 0; i < steps; i++) {
        trajectory.push({ t, y: [...y] });

        const k1 = f(t, y);
        const k2 = f(t + dt / 2, y.map((yi, j) => yi + dt * getOrThrow(k1, j) / 2));
        const k3 = f(t + dt / 2, y.map((yi, j) => yi + dt * getOrThrow(k2, j) / 2));
        const k4 = f(t + dt, y.map((yi, j) => yi + dt * getOrThrow(k3, j)));

        y = y.map(
            (yi, j) =>
                yi + (dt / 6) * (getOrThrow(k1, j) + 2 * getOrThrow(k2, j) + 2 * getOrThrow(k3, j) + getOrThrow(k4, j)));

        t += dt;
        console.log({ t, y })
    }

    return trajectory;
}


