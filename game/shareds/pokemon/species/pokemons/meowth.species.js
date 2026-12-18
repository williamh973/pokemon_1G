import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MEOWTH_SPECIES = {
  id: "meowth",
  pokedexId: "052",
  name: "MIAOUSS",
  types: ["NORMAL"],
  femaleRate: 50,
  catchRate: 255,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 69,
  baseStats: {
    hp: 40,
    attack: 45,
    defense: 35,
    specialAtt: 40,
    specialDef: 40,
    speed: 90,
  },
  animations: {
    idle: {
      front: "meowth_front_idle",
      back: "meowth_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 28, target: "persian" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 12, move: MOVES_DATABASE.bite },
      { level: 17, move: MOVES_DATABASE.payday },
      { level: 24, move: MOVES_DATABASE.screech },
      { level: 33, move: MOVES_DATABASE.furySwipes },
      { level: 44, move: MOVES_DATABASE.slash },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.payday },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
    ],
  },
};
