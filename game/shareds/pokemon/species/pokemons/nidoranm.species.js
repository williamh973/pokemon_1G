import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const NIDORAN_M_SPECIES = {
  id: "nidoranm",

  pokedexId: "032",

  name: "NIDORAN♂",

  types: ["POISON"],

  femaleRate: 0,

  catchRate: 235,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,

  baseExp: 60,

  baseStats: {
    hp: 46,
    attack: 57,
    defense: 40,
    specialAtt: 40,
    specialDef: 40,
    speed: 50,
  },

  animations: {
    idle: {
      front: "nidoranm_front_idle",
      back: "nidoranm_back_idle",
    },
  },

  evolutions: [{ method: "level", level: 16, target: "nidorino" }],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 8, move: MOVES_DATABASE.hornAttack },
      { level: 14, move: MOVES_DATABASE.poisonSting },
      { level: 21, move: MOVES_DATABASE.focusEnergy },
      { level: 29, move: MOVES_DATABASE.furyAttack },
      { level: 36, move: MOVES_DATABASE.hornDrill },
      { level: 43, move: MOVES_DATABASE.doublekick },
    ],

    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.hornDrill },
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
