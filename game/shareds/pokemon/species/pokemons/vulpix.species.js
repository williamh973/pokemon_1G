import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const VULPIX_SPECIES = {
  id: "vulpix",

  pokedexId: "037",

  name: "VULPIX",

  types: ["FIRE"],

  femaleRate: 75,

  catchRate: 190,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,

  baseExp: 63,

  baseStats: {
    hp: 38,
    attack: 41,
    defense: 40,
    specialAtt: 50,
    specialDef: 65,
    speed: 65,
  },

  animations: {
    idle: {
      front: "vulpix_front_idle",
      back: "vulpix_back_idle",
    },
  },

  evolutions: [{ method: "item", item: "fireStone", target: "ninetales" }],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.ember },
      { level: 1, move: MOVES_DATABASE.tailWhip },
      { level: 16, move: MOVES_DATABASE.quickAttack },
      { level: 21, move: MOVES_DATABASE.roar },
      { level: 28, move: MOVES_DATABASE.confuseRay },
      { level: 35, move: MOVES_DATABASE.flamethrower },
      { level: 42, move: MOVES_DATABASE.fireSpin },
    ],

    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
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
