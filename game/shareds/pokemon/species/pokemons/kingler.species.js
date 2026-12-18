import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const KINGLER_SPECIES = {
  id: "kingler",
  pokedexId: "099",
  name: "KRABBOSS",
  types: ["WATER"],
  femaleRate: 50,
  catchRate: 60,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 206,
  baseStats: {
    hp: 55,
    attack: 130,
    defense: 115,
    specialAtt: 50,
    specialDef: 50,
    speed: 75,
  },
  animations: {
    idle: {
      front: "kingler_front_idle",
      back: "kingler_back_idle",
    },
  },
  evolutions: [],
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
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.blizzard },
    ],
  },
};
