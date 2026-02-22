export function getOrThrow<T>(arr: T[], i: number): T {
    const value = arr[i]
    if (value === undefined) {
        throw new Error("Out of bounds")
    }
    return value
}
