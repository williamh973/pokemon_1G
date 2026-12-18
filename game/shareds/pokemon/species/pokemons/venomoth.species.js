import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const VENOMOTH_SPECIES = {
  id: "venomoth",
  pokedexId: "049",
  name: "AÉROMITE",
  types: ["BUG", "POISON"],
  femaleRate: 50,
  catchRate: 75,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 138,
  baseStats: {
    hp: 70,
    attack: 65,
    defense: 60,
    specialAtt: 90,
    specialDef: 75,
    speed: 90,
  },
  animations: {
    idle: {
      front: "venomoth_front_idle",
      back: "venomoth_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.disable },
      { level: 1, move: MOVES_DATABASE.leechLife },
      { level: 1, move: MOVES_DATABASE.poisonPowder },
      { level: 24, move: MOVES_DATABASE.poisonPowder },
      { level: 27, move: MOVES_DATABASE.leechLife },
      { level: 30, move: MOVES_DATABASE.stunSpore },
      { level: 38, move: MOVES_DATABASE.psybeam },
      { level: 43, move: MOVES_DATABASE.sleepPowder },
      { level: 50, move: MOVES_DATABASE.psychic },
      { level: 58, move: MOVES_DATABASE.gust },
    ],

    tmhm: [
      { move: MOVES_DATABASE.razorWind },
      { move: MOVES_DATABASE.whirlwind },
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
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.psywave },
    ],
  },
};
