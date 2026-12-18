import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const KADABRA_SPECIES = {
  id: "kadabra",
  pokedexId: "064",
  name: "KADABRA",
  types: ["PSYCHIC"],
  femaleRate: 25,
  catchRate: 100,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 145,
  baseStats: {
    hp: 40,
    attack: 35,
    defense: 30,
    specialAtt: 120,
    specialDef: 70,
    speed: 105,
  },
  animations: {
    idle: {
      front: "kadabra_front_idle",
      back: "kadabra_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.teleport },
      { level: 1, move: MOVES_DATABASE.kinesis },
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
