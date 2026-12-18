import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const DIGLETT_SPECIES = {
  id: "diglett",
  pokedexId: "050",
  name: "TAUPIQUEUR",
  types: ["GROUND"],
  femaleRate: 50,
  catchRate: 255,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 81,
  baseStats: {
    hp: 10,
    attack: 55,
    defense: 25,
    specialAtt: 35,
    specialDef: 45,
    speed: 95,
  },
  animations: {
    idle: {
      front: "diglett_front_idle",
      back: "diglett_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 26, target: "dugtrio" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 15, move: MOVES_DATABASE.growl },
      { level: 19, move: MOVES_DATABASE.dig },
      { level: 24, move: MOVES_DATABASE.sandAttack },
      { level: 31, move: MOVES_DATABASE.slash },
      { level: 40, move: MOVES_DATABASE.earthquake },
      { level: 48, move: MOVES_DATABASE.earthpower },
      { level: 54, move: MOVES_DATABASE.fissure },
    ],

    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.fissure },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.rockSlide },
    ],
  },
};
