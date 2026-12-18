import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const HYPNO_SPECIES = {
  id: "hypno",
  pokedexId: "097",
  name: "HYPNOMADE",
  types: ["PSYCHIC"],
  femaleRate: 50,
  catchRate: 75,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 165,
  baseStats: {
    hp: 85,
    attack: 73,
    defense: 70,
    specialAtt: 73,
    specialDef: 115,
    speed: 67,
  },
  animations: {
    idle: {
      front: "hypno_front_idle",
      back: "hypno_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.hypnosis },
      { level: 1, move: MOVES_DATABASE.confusion },
      { level: 1, move: MOVES_DATABASE.disable },
      { level: 1, move: MOVES_DATABASE.barrier },
      { level: 1, move: MOVES_DATABASE.pound },
      { level: 7, move: MOVES_DATABASE.disable },
      { level: 11, move: MOVES_DATABASE.confusion },
      { level: 17, move: MOVES_DATABASE.headbutt },
      { level: 21, move: MOVES_DATABASE.poisonGas },
      { level: 29, move: MOVES_DATABASE.meditate },
      { level: 35, move: MOVES_DATABASE.psychic },
      { level: 43, move: MOVES_DATABASE.psybeam },
      { level: 49, move: MOVES_DATABASE.metronome },
      { level: 57, move: MOVES_DATABASE.haze },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.selfDestruct },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.flash },
      { move: MOVES_DATABASE.rest },
    ],
  },
};
