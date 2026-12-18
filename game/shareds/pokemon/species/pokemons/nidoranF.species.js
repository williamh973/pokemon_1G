import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const NIDORAN_F_SPECIES = {
  id: "nidoranf",

  pokedexId: "029",

  name: "NIDORAN♀",

  types: ["POISON"],

  femaleRate: 100,

  catchRate: 235,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,

  baseExp: 59,

  baseStats: {
    hp: 55,
    attack: 47,
    defense: 52,
    specialAtt: 40,
    specialDef: 40,
    speed: 41,
  },

  animations: {
    idle: {
      front: "nidoranf_front_idle",
      back: "nidoranf_back_idle",
    },
  },

  evolutions: [{ method: "level", level: 16, target: "nidorina" }],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 8, move: MOVES_DATABASE.scratch },
      { level: 14, move: MOVES_DATABASE.poisonSting },
      { level: 21, move: MOVES_DATABASE.tailWhip },
      { level: 29, move: MOVES_DATABASE.bite },
      { level: 36, move: MOVES_DATABASE.furySwipes },
      { level: 43, move: MOVES_DATABASE.doublekick },
    ],

    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
    ],
  },
};
