import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const RATICATE_SPECIES = {
  id: "raticate",

  pokedexId: "020",

  name: "RATTATAC",

  types: ["NORMAL"],

  femaleRate: 50,

  catchRate: 127,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,

  baseExp: 116,

  baseStats: {
    hp: 55,
    attack: 81,
    defense: 60,
    specialAtt: 50,
    specialDef: 70,
    speed: 97,
  },

  animations: {
    idle: {
      front: "raticate_front_idle",
      back: "raticate_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.tailWhip },
      { level: 1, move: MOVES_DATABASE.quickAttack },
      { level: 7, move: MOVES_DATABASE.quickAttack },
      { level: 14, move: MOVES_DATABASE.hyperFang },
      { level: 27, move: MOVES_DATABASE.focusEnergy },
      { level: 41, move: MOVES_DATABASE.superFang },
    ],

    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
    ],
  },
};
