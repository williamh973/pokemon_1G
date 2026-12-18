import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const PARAS_SPECIES = {
  id: "paras",
  pokedexId: "046",
  name: "PARAS",
  types: ["BUG", "GRASS"],
  femaleRate: 50,
  catchRate: 190,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 70,
  baseStats: {
    hp: 35,
    attack: 70,
    defense: 55,
    specialAtt: 45,
    specialDef: 55,
    speed: 25,
  },
  animations: {
    idle: {
      front: "paras_front_idle",
      back: "paras_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 24, target: "parasect" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 13, move: MOVES_DATABASE.stunSpore },
      { level: 20, move: MOVES_DATABASE.leechLife },
      { level: 27, move: MOVES_DATABASE.spore },
      { level: 34, move: MOVES_DATABASE.slash },
      { level: 41, move: MOVES_DATABASE.growth },
    ],
    tmhm: [
      { move: MOVES_DATABASE.swordsDance },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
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
