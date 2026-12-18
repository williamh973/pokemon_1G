import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const FEAROW_SPECIES = {
  id: "fearow",

  pokedexId: "022",

  name: "RAPASDEPIC",

  types: ["NORMAL", "FLYING"],

  femaleRate: 50,

  catchRate: 90,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,

  baseExp: 162,

  baseStats: {
    hp: 65,
    attack: 90,
    defense: 65,
    specialAtt: 61,
    specialDef: 61,
    speed: 100,
  },

  animations: {
    idle: {
      front: "fearow_front_idle",
      back: "fearow_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 1, move: MOVES_DATABASE.peck },
      { level: 9, move: MOVES_DATABASE.leer },
      { level: 15, move: MOVES_DATABASE.furyAttack },
      { level: 25, move: MOVES_DATABASE.mirrorMove },
      { level: 34, move: MOVES_DATABASE.drillPeck },
      { level: 43, move: MOVES_DATABASE.agility },
    ],

    tmhm: [
      { move: MOVES_DATABASE.razorWind },
      { move: MOVES_DATABASE.whirlwind },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.fly },
    ],
  },
};
