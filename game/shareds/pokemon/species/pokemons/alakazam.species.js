import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const ALAKAZAM_SPECIES = {
  id: "alakazam",
  pokedexId: "065",
  name: "ALAKAZAM",
  types: ["PSYCHIC"],
  femaleRate: 25,
  catchRate: 50,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 186,
  baseStats: {
    hp: 55,
    attack: 50,
    defense: 45,
    specialAtt: 135,
    specialDef: 85,
    speed: 120,
  },
  animations: {
    idle: {
      front: "alakazam_front_idle",
      back: "alakazam_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.acid },
      { level: 1, move: MOVES_DATABASE.confusion },
      { level: 1, move: MOVES_DATABASE.barrier },
      { level: 1, move: MOVES_DATABASE.confusion },
      { level: 16, move: MOVES_DATABASE.confusion },
      { level: 18, move: MOVES_DATABASE.disable },
      { level: 21, move: MOVES_DATABASE.psybeam },
      { level: 23, move: MOVES_DATABASE.reflect },
      { level: 25, move: MOVES_DATABASE.recover },
      { level: 36, move: MOVES_DATABASE.psychic },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.shadowBall },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.irontail },
      { move: MOVES_DATABASE.psychic },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.flash },
    ],
  },
};
