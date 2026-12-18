import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const WIGGLYTUFF_SPECIES = {
  id: "wigglytuff",

  pokedexId: "040",

  name: "GRODOUDOU",

  types: ["NORMAL"],

  femaleRate: 75,

  catchRate: 50,

  growthRate: GROWTH_RATES_DATABASE.FAST,

  baseExp: 109,

  baseStats: {
    hp: 140,
    attack: 70,
    defense: 45,
    specialAtt: 75,
    specialDef: 50,
    speed: 45,
  },

  animations: {
    idle: {
      front: "wigglytuff_front_idle",
      back: "wigglytuff_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.sing },
      { level: 1, move: MOVES_DATABASE.disable },
      { level: 1, move: MOVES_DATABASE.defensecurl },
      { level: 1, move: MOVES_DATABASE.doubleSlap },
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
      { move: MOVES_DATABASE.hyperBeam },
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
