import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const ODDISH_SPECIES = {
  id: "oddish",

  pokedexId: "043",

  name: "MYSTHERBE",

  types: ["GRASS", "POISON"],

  femaleRate: 50,

  catchRate: 255,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,

  baseExp: 78,

  baseStats: {
    hp: 45,
    attack: 50,
    defense: 55,
    specialAtt: 75,
    specialDef: 65,
    speed: 30,
  },

  animations: {
    idle: {
      front: "oddish_front_idle",
      back: "oddish_back_idle",
    },
  },

  evolutions: [{ method: "level", level: 21, target: "gloom" }],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.absorb },
      { level: 15, move: MOVES_DATABASE.poisonPowder },
      { level: 17, move: MOVES_DATABASE.stunSpore },
      { level: 19, move: MOVES_DATABASE.sleepPowder },
      { level: 24, move: MOVES_DATABASE.acid },
      { level: 33, move: MOVES_DATABASE.petalDance },
      { level: 46, move: MOVES_DATABASE.solarBeam },
    ],

    tmhm: [
      { move: MOVES_DATABASE.swordsDance },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.solarBeam },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.cut },
    ],
  },
};
