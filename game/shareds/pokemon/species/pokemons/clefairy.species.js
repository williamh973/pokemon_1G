import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const CLEFAIRY_SPECIES = {
  id: "clefairy",

  pokedexId: "035",

  name: "MELOFEE",

  types: ["NORMAL"],

  femaleRate: 75,

  catchRate: 150,

  growthRate: GROWTH_RATES_DATABASE.FAST,

  baseExp: 68,

  baseStats: {
    hp: 70,
    attack: 45,
    defense: 48,
    specialAtt: 60,
    specialDef: 65,
    speed: 35,
  },

  animations: {
    idle: {
      front: "clefairy_front_idle",
      back: "clefairy_back_idle",
    },
  },

  evolutions: [{ method: "item", item: "moonStone", target: "clefable" }],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.pound },
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 13, move: MOVES_DATABASE.sing },
      { level: 18, move: MOVES_DATABASE.doubleSlap },
      { level: 24, move: MOVES_DATABASE.minimize },
      { level: 31, move: MOVES_DATABASE.metronome },
      { level: 39, move: MOVES_DATABASE.defensecurl },
      { level: 48, move: MOVES_DATABASE.lightScreen },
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
      { move: MOVES_DATABASE.metronome },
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
