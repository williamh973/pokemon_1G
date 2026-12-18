import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const POLIWRATH_SPECIES = {
  id: "poliwrath",
  pokedexId: "062",
  name: "TARTARD",
  types: ["WATER", "FIGHT"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 185,
  baseStats: {
    hp: 90,
    attack: 85,
    defense: 95,
    specialAtt: 70,
    specialDef: 90,
    speed: 70,
  },
  animations: {
    idle: {
      front: "poliwrath_front_idle",
      back: "poliwrath_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.bubble },
      { level: 1, move: MOVES_DATABASE.watergun },
      { level: 7, move: MOVES_DATABASE.hypnosis },
      { level: 19, move: MOVES_DATABASE.doubleSlap },
      { level: 35, move: MOVES_DATABASE.bodySlam },
      { level: 51, move: MOVES_DATABASE.hydroPump },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.psychic },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.surf },
      { move: MOVES_DATABASE.strength },
      { move: MOVES_DATABASE.waterfall },
    ],
  },
};
