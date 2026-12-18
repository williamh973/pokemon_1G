import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const ARCANINE_SPECIES = {
  id: "arcanine",
  pokedexId: "059",
  name: "ARCANIN",
  types: ["FIRE"],
  femaleRate: 25,
  catchRate: 75,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 213,
  baseStats: {
    hp: 90,
    attack: 110,
    defense: 80,
    specialAtt: 100,
    specialDef: 80,
    speed: 95,
  },
  animations: {
    idle: {
      front: "arcanine_front_idle",
      back: "arcanine_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.bite },
      { level: 1, move: MOVES_DATABASE.roar },
      { level: 18, move: MOVES_DATABASE.ember },
      { level: 23, move: MOVES_DATABASE.leer },
      { level: 30, move: MOVES_DATABASE.takeDown },
      { level: 39, move: MOVES_DATABASE.agility },
      { level: 50, move: MOVES_DATABASE.extremespeed },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.dragonRage },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
    ],
  },
};
