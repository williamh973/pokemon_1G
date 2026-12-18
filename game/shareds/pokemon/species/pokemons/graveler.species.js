import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const GRAVELER_SPECIES = {
  id: "graveler",
  pokedexId: "075",
  name: "GRAVALANCH",
  types: ["ROCK", "GROUND"],
  femaleRate: 50,
  catchRate: 120,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 134,
  baseStats: {
    hp: 55,
    attack: 95,
    defense: 115,
    specialAtt: 45,
    specialDef: 45,
    speed: 35,
  },
  animations: {
    idle: {
      front: "graveler_front_idle",
      back: "graveler_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.defensecurl },
      { level: 1, move: MOVES_DATABASE.rockThrow },
      { level: 21, move: MOVES_DATABASE.selfDestruct },
      { level: 45, move: MOVES_DATABASE.earthquake },
      { level: 53, move: MOVES_DATABASE.explosion },
      { level: 62, move: MOVES_DATABASE.doubleEdge },
    ],
    tmhm: [
      { move: MOVES_DATABASE.megaPunch },
      { move: MOVES_DATABASE.megaKick },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.strength },
      { move: MOVES_DATABASE.selfDestruct },
      { move: MOVES_DATABASE.explosion },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.rockSlide },
      { move: MOVES_DATABASE.headbutt },
    ],
  },
};
