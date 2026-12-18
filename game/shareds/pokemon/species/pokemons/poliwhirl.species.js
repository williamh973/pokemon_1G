import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const POLIWHIRL_SPECIES = {
  id: "poliwhirl",
  pokedexId: "061",
  name: "TETARTE",
  types: ["WATER"],
  femaleRate: 50,
  catchRate: 120,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 131,
  baseStats: {
    hp: 65,
    attack: 65,
    defense: 65,
    specialAtt: 50,
    specialDef: 50,
    speed: 90,
  },
  animations: {
    idle: {
      front: "poliwhirl_front_idle",
      back: "poliwhirl_back_idle",
    },
  },
  evolutions: [
    { method: "level", level: 25, target: "poliwrath" },
    { method: "item", item: "waterStone", target: "poliwrath" },
  ],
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
