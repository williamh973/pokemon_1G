import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const EKANS_SPECIES = {
  id: "ekans",

  pokedexId: "023",

  name: "ABO",

  types: ["POISON"],

  femaleRate: 50,

  catchRate: 255,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,

  baseExp: 62,

  baseStats: {
    hp: 35,
    attack: 60,
    defense: 44,
    specialAtt: 40,
    specialDef: 54,
    speed: 55,
  },

  animations: {
    idle: {
      front: "ekans_front_idle",
      back: "ekans_back_idle",
    },
  },

  evolutions: [
    {
      method: "level",
      level: 22,
      target: "arbok",
    },
  ],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.wrap },
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 10, move: MOVES_DATABASE.poisonSting },
      { level: 17, move: MOVES_DATABASE.bite },
      { level: 24, move: MOVES_DATABASE.glare },
      { level: 31, move: MOVES_DATABASE.screech },
      { level: 38, move: MOVES_DATABASE.acid },
    ],

    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.fissure },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.rockSlide },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
