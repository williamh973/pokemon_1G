import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const DUGTRIO_SPECIES = {
  id: "dugtrio",
  pokedexId: "051",
  name: "TRIOPIKEUR",
  types: ["GROUND"],
  femaleRate: 50,
  catchRate: 50,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 153,
  baseStats: {
    hp: 35,
    attack: 80,
    defense: 50,
    specialAtt: 50,
    specialDef: 70,
    speed: 120,
  },
  animations: {
    idle: {
      front: "dugtrio_front_idle",
      back: "dugtrio_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 1, move: MOVES_DATABASE.dig },
      { level: 15, move: MOVES_DATABASE.growl },
      { level: 19, move: MOVES_DATABASE.dig },
      { level: 24, move: MOVES_DATABASE.sandAttack },
      { level: 35, move: MOVES_DATABASE.slash },
      { level: 47, move: MOVES_DATABASE.earthquake },
      { level: 59, move: MOVES_DATABASE.earthpower },
      { level: 64, move: MOVES_DATABASE.fissure },
    ],

    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.fissure },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.rockSlide },
    ],
  },
};
