import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const EXEGGUTOR_SPECIES = {
  id: "exeggutor",
  pokedexId: "103",
  name: "NOADKOKO",
  types: ["GRASS", "PSYCHIC"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 212,
  baseStats: {
    hp: 95,
    attack: 95,
    defense: 85,
    specialAtt: 125,
    specialDef: 65,
    speed: 55,
  },
  animations: {
    idle: {
      front: "exeggutor_front_idle",
      back: "exeggutor_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.barrage },
      { level: 1, move: MOVES_DATABASE.hypnosis },
      { level: 28, move: MOVES_DATABASE.stomp },
      { level: 35, move: MOVES_DATABASE.eggBomb },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.solarBeam },
      { move: MOVES_DATABASE.psychic },
      { move: MOVES_DATABASE.teleport },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.selfDestruct },
      { move: MOVES_DATABASE.eggBomb },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.psywave },
      { move: MOVES_DATABASE.explosion },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
