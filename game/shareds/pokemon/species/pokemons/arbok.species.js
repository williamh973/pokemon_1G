import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const ARBOK_SPECIES = {
  id: "arbok",

  pokedexId: "024",

  name: "ARBOK",

  types: ["POISON"],

  femaleRate: 50,

  catchRate: 90,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,

  baseExp: 147,

  baseStats: {
    hp: 60,
    attack: 85,
    defense: 69,
    specialAtt: 65,
    specialDef: 79,
    speed: 80,
  },

  animations: {
    idle: {
      front: "arbok_front_idle",
      back: "arbok_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.wrap },
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 1, move: MOVES_DATABASE.poisonSting },
      { level: 10, move: MOVES_DATABASE.poisonSting },
      { level: 17, move: MOVES_DATABASE.bite },
      { level: 27, move: MOVES_DATABASE.glare },
      { level: 36, move: MOVES_DATABASE.screech },
      { level: 47, move: MOVES_DATABASE.acid },
    ],

    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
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
