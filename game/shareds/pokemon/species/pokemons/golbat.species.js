import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const GOLBAT_SPECIES = {
  id: "golbat",

  pokedexId: "042",

  name: "NOSFERALTO",

  types: ["POISON", "FLYING"],

  femaleRate: 50,

  catchRate: 90,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,

  baseExp: 159,

  baseStats: {
    hp: 75,
    attack: 80,
    defense: 70,
    specialAtt: 65,
    specialDef: 75,
    speed: 90,
  },

  animations: {
    idle: {
      front: "golbat_front_idle",
      back: "golbat_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.leechLife },
      { level: 1, move: MOVES_DATABASE.screech },
      { level: 1, move: MOVES_DATABASE.bite },
      { level: 10, move: MOVES_DATABASE.supersonic },
      { level: 15, move: MOVES_DATABASE.bite },
      { level: 21, move: MOVES_DATABASE.confuseRay },
      { level: 32, move: MOVES_DATABASE.wingAttack },
      { level: 43, move: MOVES_DATABASE.haze },
    ],

    tmhm: [
      { move: MOVES_DATABASE.razorWind },
      { move: MOVES_DATABASE.whirlwind },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.rest },
    ],
  },
};
