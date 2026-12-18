import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const KRABBY_SPECIES = {
  id: "krabby",
  pokedexId: "098",
  name: "KRABBY",
  types: ["WATER"],
  femaleRate: 50,
  catchRate: 225,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 115,
  baseStats: {
    hp: 30,
    attack: 105,
    defense: 90,
    specialAtt: 25,
    specialDef: 25,
    speed: 50,
  },
  animations: {
    idle: {
      front: "krabby_front_idle",
      back: "krabby_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 28,
      target: "kingler",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.bubble },
      { level: 5, move: MOVES_DATABASE.leer },
      { level: 12, move: MOVES_DATABASE.viceGrip },
      { level: 16, move: MOVES_DATABASE.harden },
      { level: 23, move: MOVES_DATABASE.withdraw },
      { level: 27, move: MOVES_DATABASE.stomp },
      { level: 34, move: MOVES_DATABASE.guillotine },
      { level: 45, move: MOVES_DATABASE.crabhammer },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.surf },
      { move: MOVES_DATABASE.strength },
      { move: MOVES_DATABASE.waterfall },
    ],
  },
};
