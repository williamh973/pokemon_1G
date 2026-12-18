import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const SANDSHREW_SPECIES = {
  id: "sandshrew",

  pokedexId: "027",

  name: "SABELETTE",

  types: ["GROUND"],

  femaleRate: 50,

  catchRate: 255,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,

  baseExp: 93,

  baseStats: {
    hp: 50,
    attack: 75,
    defense: 85,
    specialAtt: 20,
    specialDef: 30,
    speed: 40,
  },

  animations: {
    idle: {
      front: "sandshrew_front_idle",
      back: "sandshrew_back_idle",
    },
  },

  evolutions: [
    {
      method: "level",
      level: 22,
      target: "sandslash",
    },
  ],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 5, move: MOVES_DATABASE.irondefense },
      { level: 10, move: MOVES_DATABASE.sandAttack },
      { level: 17, move: MOVES_DATABASE.slash },
      { level: 24, move: MOVES_DATABASE.poisonSting },
      { level: 31, move: MOVES_DATABASE.swift },
      { level: 38, move: MOVES_DATABASE.furySwipes },
    ],

    tmhm: [
      { move: MOVES_DATABASE.swordsDance },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.submission },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.fissure },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.rockSlide },
      { move: MOVES_DATABASE.cut },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
