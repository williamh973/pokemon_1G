import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const STEELIX_SPECIES = {
  id: "steelix",
  pokedexId: "208",
  name: "STEELIX",
  types: ["STEEL", "GROUND"],
  femaleRate: 50,
  catchRate: 25,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 196,
  baseStats: {
    hp: 75,
    attack: 85,
    defense: 200,
    specialAtt: 55,
    specialDef: 65,
    speed: 30,
  },
  animations: {
    idle: {
      front: "steelix_front_idle",
      back: "steelix_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.bind },
      { level: 1, move: MOVES_DATABASE.rockThrow },
      { level: 6, move: MOVES_DATABASE.harden },
      { level: 15, move: MOVES_DATABASE.screech },
      { level: 24, move: MOVES_DATABASE.rockSlide },
      { level: 30, move: MOVES_DATABASE.slam },
      { level: 36, move: MOVES_DATABASE.dig },
      { level: 42, move: MOVES_DATABASE.earthquake },
      { level: 55, move: MOVES_DATABASE.irontail },
      { level: 67, move: MOVES_DATABASE.earthpower },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.roar },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.fissure },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.mirrorMove },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rockSlide },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
