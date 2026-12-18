import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const NIDOKING_SPECIES = {
  id: "nidoking",

  pokedexId: "034",

  name: "NIDOKING",

  types: ["POISON", "GROUND"],

  femaleRate: 0,

  catchRate: 45,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,

  baseExp: 195,

  baseStats: {
    hp: 81,
    attack: 92,
    defense: 77,
    specialAtt: 85,
    specialDef: 75,
    speed: 85,
  },

  animations: {
    idle: {
      front: "nidoking_front_idle",
      back: "nidoking_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.hornAttack },
      { level: 1, move: MOVES_DATABASE.poisonSting },
      { level: 1, move: MOVES_DATABASE.thrash },
      { level: 8, move: MOVES_DATABASE.doublekick },
      { level: 14, move: MOVES_DATABASE.hornAttack },
      { level: 23, move: MOVES_DATABASE.poisonSting },
      { level: 30, move: MOVES_DATABASE.thrash },
      { level: 43, move: MOVES_DATABASE.earthpower },
    ],

    tmhm: [
      { move: MOVES_DATABASE.megaPunch },
      { move: MOVES_DATABASE.megaKick },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.hornDrill },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.payday },
      { move: MOVES_DATABASE.submission },
      { move: MOVES_DATABASE.counter },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.fissure },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.rockSlide },
      { move: MOVES_DATABASE.surf },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
