import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const GROWLITHE_SPECIES = {
  id: "growlithe",
  pokedexId: "058",
  name: "CANINOS",
  types: ["FIRE"],
  femaleRate: 25,
  catchRate: 190,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 91,
  baseStats: {
    hp: 55,
    attack: 70,
    defense: 45,
    specialAtt: 70,
    specialDef: 50,
    speed: 60,
  },
  animations: {
    idle: {
      front: "growlithe_front_idle",
      back: "growlithe_back_idle",
    },
  },
  evolutions: [{ method: "item", item: "fireStone", target: "arcanine" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.bite },
      { level: 1, move: MOVES_DATABASE.roar },
      { level: 18, move: MOVES_DATABASE.ember },
      { level: 23, move: MOVES_DATABASE.leer },
      { level: 30, move: MOVES_DATABASE.takeDown },
      { level: 39, move: MOVES_DATABASE.agility },
      { level: 50, move: MOVES_DATABASE.flamethrower },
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
