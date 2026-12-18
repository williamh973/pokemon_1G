import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const NINETALES_SPECIES = {
  id: "ninetales",

  pokedexId: "038",

  name: "FEUNARD",

  types: ["FIRE"],

  femaleRate: 75,

  catchRate: 75,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,

  baseExp: 178,

  baseStats: {
    hp: 73,
    attack: 76,
    defense: 75,
    specialAtt: 81,
    specialDef: 100,
    speed: 100,
  },

  animations: {
    idle: {
      front: "ninetales_front_idle",
      back: "ninetales_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.ember },
      { level: 1, move: MOVES_DATABASE.confuseRay },
      { level: 21, move: MOVES_DATABASE.tailWhip },
      { level: 28, move: MOVES_DATABASE.quickAttack },
      { level: 34, move: MOVES_DATABASE.roar },
    ],

    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
    ],
  },
};
