import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const NIDORINO_SPECIES = {
  id: "nidorino",

  pokedexId: "033",

  name: "NIDORINO",

  types: ["POISON"],

  femaleRate: 0,

  catchRate: 120,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,

  baseExp: 118,

  baseStats: {
    hp: 61,
    attack: 72,
    defense: 57,
    specialAtt: 55,
    specialDef: 55,
    speed: 65,
  },

  animations: {
    idle: {
      front: "nidorino_front_idle",
      back: "nidorino_back_idle",
    },
  },

  evolutions: [{ method: "item", item: "moonStone", target: "nidoking" }],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.hornAttack },
      { level: 8, move: MOVES_DATABASE.hornAttack },
      { level: 14, move: MOVES_DATABASE.poisonSting },
      { level: 23, move: MOVES_DATABASE.focusEnergy },
      { level: 32, move: MOVES_DATABASE.furyAttack },
      { level: 41, move: MOVES_DATABASE.hornDrill },
      { level: 50, move: MOVES_DATABASE.doublekick },
    ],

    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.hornDrill },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.iceBeam },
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
