import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const SANDSLASH_SPECIES = {
  id: "sandslash",

  pokedexId: "028",

  name: "SABLAIREAU",

  types: ["GROUND"],

  femaleRate: 50,

  catchRate: 90,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,

  baseExp: 163,

  baseStats: {
    hp: 75,
    attack: 100,
    defense: 110,
    specialAtt: 45,
    specialDef: 55,
    speed: 65,
  },

  animations: {
    idle: {
      front: "sandslash_front_idle",
      back: "sandslash_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 5, move: MOVES_DATABASE.irondefense },
      { level: 10, move: MOVES_DATABASE.sandAttack },
      { level: 17, move: MOVES_DATABASE.slash },
      { level: 27, move: MOVES_DATABASE.poisonSting },
      { level: 36, move: MOVES_DATABASE.swift },
      { level: 47, move: MOVES_DATABASE.furySwipes },
    ],

    tmhm: [
      { move: MOVES_DATABASE.swordsDance },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.submission },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.fissure },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.rockSlide },
      { move: MOVES_DATABASE.cut },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
