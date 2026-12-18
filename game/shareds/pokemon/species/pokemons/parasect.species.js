import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const PARASECT_SPECIES = {
  id: "parasect",
  pokedexId: "047",
  name: "PARASECT",
  types: ["BUG", "GRASS"],
  femaleRate: 50,
  catchRate: 75,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 128,
  baseStats: {
    hp: 60,
    attack: 95,
    defense: 80,
    specialAtt: 60,
    specialDef: 80,
    speed: 30,
  },
  animations: {
    idle: {
      front: "parasect_front_idle",
      back: "parasect_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 1, move: MOVES_DATABASE.stunSpore },
      { level: 1, move: MOVES_DATABASE.leechLife },
      { level: 13, move: MOVES_DATABASE.stunSpore },
      { level: 20, move: MOVES_DATABASE.leechLife },
      { level: 30, move: MOVES_DATABASE.spore },
      { level: 39, move: MOVES_DATABASE.slash },
      { level: 48, move: MOVES_DATABASE.growth },
    ],

    tmhm: [
      { move: MOVES_DATABASE.swordsDance },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.solarBeam },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.cut },
    ],
  },
};
