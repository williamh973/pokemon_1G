import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const GLOOM_SPECIES = {
  id: "gloom",

  pokedexId: "044",

  name: "ORTIDE",

  types: ["GRASS", "POISON"],

  femaleRate: 50,

  catchRate: 120,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,

  baseExp: 138,

  baseStats: {
    hp: 60,
    attack: 65,
    defense: 70,
    specialAtt: 85,
    specialDef: 75,
    speed: 40,
  },

  animations: {
    idle: {
      front: "gloom_front_idle",
      back: "gloom_back_idle",
    },
  },

  evolutions: [{ method: "item", item: "leafStone", target: "vileplume" }],

  baseStats: {
    hp: 60,
    attack: 65,
    defense: 70,
    specialAtt: 85,
    specialDef: 85,
    speed: 40,
  },

  baseExp: 132,

  evolutions: [{ method: "item", item: "leafStone", target: "vileplume" }],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.absorb },
      { level: 1, move: MOVES_DATABASE.poisonPowder },
      { level: 1, move: MOVES_DATABASE.stunSpore },
      { level: 15, move: MOVES_DATABASE.poisonPowder },
      { level: 17, move: MOVES_DATABASE.stunSpore },
      { level: 19, move: MOVES_DATABASE.sleepPowder },
      { level: 28, move: MOVES_DATABASE.acid },
      { level: 38, move: MOVES_DATABASE.petalDance },
      { level: 52, move: MOVES_DATABASE.solarBeam },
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
