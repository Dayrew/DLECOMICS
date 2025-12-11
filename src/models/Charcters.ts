import {Universe, AttackDistance, ForceType} from "./types"

export default interface Character {
    id: number,
    name: string,
    gender: string,
    human: string,
    age: number,
    firstAppearance: string,
    forceType: ForceType,
    universe: Universe,
    attackDistance: AttackDistance[],
}