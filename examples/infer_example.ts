type State = number[]

type func = (a: string) => State


type fargs = {
    initialConditions: number[],
}


type extended_fargs = fargs | any

type extended_func = (...arg0: extended_fargs[]) => State


const f1: extended_func (...arg0) {

}
