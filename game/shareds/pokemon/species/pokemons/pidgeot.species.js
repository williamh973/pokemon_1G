import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const PIDGEOT_SPECIES = {
  id: "pidgeot",

  pokedexId: "018",

  name: "ROUCARNAGE",

  types: ["NORMAL", "FLYING"],

  femaleRate: 50,

  catchRate: 45,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,

  baseExp: 172,

  baseStats: {
    hp: 83,
    attack: 80,
    defense: 75,
    specialAtt: 70,
    specialDef: 70,
    speed: 91,
  },

  animations: {
    idle: {
      front: "pidgeot_front_idle",
      back: "pidgeot_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.gust },
      { level: 1, move: MOVES_DATABASE.quickAttack },
      { level: 1, move: MOVES_DATABASE.sandAttack },
      { level: 5, move: MOVES_DATABASE.sandAttack },
      { level: 12, move: MOVES_DATABASE.quickAttack },
      { level: 21, move: MOVES_DATABASE.whirlwind },
      { level: 31, move: MOVES_DATABASE.wingAttack },
      { level: 44, move: MOVES_DATABASE.agility },
      { level: 54, move: MOVES_DATABASE.mirrorMove },
    ],

    tmhm: [
      { move: MOVES_DATABASE.razorWind },
      { move: MOVES_DATABASE.whirlwind },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.fly },
    ],
  },
};
