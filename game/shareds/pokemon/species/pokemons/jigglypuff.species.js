import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const JIGGLYPUFF_SPECIES = {
  id: "jigglypuff",

  pokedexId: "039",

  name: "RONDOUDOU",

  types: ["NORMAL"],

  femaleRate: 75,

  catchRate: 170,

  growthRate: GROWTH_RATES_DATABASE.FAST,

  baseExp: 76,

  baseStats: {
    hp: 115,
    attack: 45,
    defense: 20,
    specialAtt: 45,
    specialDef: 25,
    speed: 20,
  },

  animations: {
    idle: {
      front: "jigglypuff_front_idle",
      back: "jigglypuff_back_idle",
    },
  },

  evolutions: [
    {
      method: "item",
      item: "moonStone",
      target: "wigglytuff",
    },
  ],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.sing },
      { level: 9, move: MOVES_DATABASE.pound },
      { level: 14, move: MOVES_DATABASE.disable },
      { level: 19, move: MOVES_DATABASE.defensecurl },
      { level: 24, move: MOVES_DATABASE.doubleSlap },
      { level: 29, move: MOVES_DATABASE.rest },
      { level: 34, move: MOVES_DATABASE.bodySlam },
      { level: 39, move: MOVES_DATABASE.doubleEdge },
    ],

    tmhm: [
      { move: MOVES_DATABASE.megaPunch },
      { move: MOVES_DATABASE.megaKick },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.submission },
      { move: MOVES_DATABASE.counter },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.solarBeam },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.psychic },
      { move: MOVES_DATABASE.teleport },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.thunderWave },
      { move: MOVES_DATABASE.psywave },
      { move: MOVES_DATABASE.triAttack },
      { move: MOVES_DATABASE.strength },
      { move: MOVES_DATABASE.flash },
    ],
  },
};
