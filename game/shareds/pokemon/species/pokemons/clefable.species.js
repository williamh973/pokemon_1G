import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const CLEFABLE_SPECIES = {
  id: "clefable",

  pokedexId: "036",

  name: "MELODELF",

  types: ["NORMAL"],

  femaleRate: 75,

  catchRate: 25,

  growthRate: GROWTH_RATES_DATABASE.FAST,

  baseExp: 129,

  baseStats: {
    hp: 95,
    attack: 70,
    defense: 73,
    specialAtt: 85,
    specialDef: 90,
    speed: 60,
  },

  animations: {
    idle: {
      front: "clefable_front_idle",
      back: "clefable_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.sing },
      { level: 1, move: MOVES_DATABASE.doubleSlap },
      { level: 1, move: MOVES_DATABASE.minimize },
      { level: 1, move: MOVES_DATABASE.metronome },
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
