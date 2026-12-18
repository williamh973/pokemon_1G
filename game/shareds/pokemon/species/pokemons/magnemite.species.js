import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MAGNEMITE_SPECIES = {
  id: "magnemite",
  pokedexId: "081",
  name: "MAGNÉTI",
  types: ["ELECTRIC", "STEEL"],
  femaleRate: 0,
  catchRate: 190,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 89,
  baseStats: {
    hp: 25,
    attack: 35,
    defense: 70,
    specialAtt: 95,
    specialDef: 55,
    speed: 45,
  },
  animations: {
    idle: {
      front: "magnemite_front_idle",
      back: "magnemite_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 30,
      target: "magneton",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 21, move: MOVES_DATABASE.sonicBoom },
      { level: 25, move: MOVES_DATABASE.thundershock },
      { level: 29, move: MOVES_DATABASE.supersonic },
      { level: 35, move: MOVES_DATABASE.thunderWave },
      { level: 41, move: MOVES_DATABASE.swift },
      { level: 47, move: MOVES_DATABASE.screech },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.lightScreen },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.teleport },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.thunderWave },
      { move: MOVES_DATABASE.flash },
    ],
  },
};
