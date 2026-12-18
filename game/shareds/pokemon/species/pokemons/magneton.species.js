import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MAGNETON_SPECIES = {
  id: "magneton",
  pokedexId: "082",
  name: "MAGNÉTON",
  types: ["ELECTRIC", "STEEL"],
  femaleRate: 0,
  catchRate: 60,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 161,
  baseStats: {
    hp: 50,
    attack: 60,
    defense: 95,
    specialAtt: 120,
    specialDef: 70,
    speed: 70,
  },
  animations: {
    idle: {
      front: "magneton_front_idle",
      back: "magneton_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.sonicBoom },
      { level: 1, move: MOVES_DATABASE.thundershock },
      { level: 21, move: MOVES_DATABASE.sonicBoom },
      { level: 25, move: MOVES_DATABASE.thundershock },
      { level: 29, move: MOVES_DATABASE.supersonic },
      { level: 38, move: MOVES_DATABASE.thunderWave },
      { level: 46, move: MOVES_DATABASE.swift },
      { level: 54, move: MOVES_DATABASE.screech },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.teleport },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.thunderWave },
      { move: MOVES_DATABASE.flash },
      { move: MOVES_DATABASE.lightScreen },
    ],
  },
};
