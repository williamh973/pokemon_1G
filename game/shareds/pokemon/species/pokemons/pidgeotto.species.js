import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const PIDGEOTTO_SPECIES = {
  id: "pidgeotto",
  pokedexId: "017",
  name: "ROUCOUPS",
  types: ["NORMAL", "FLYING"],
  femaleRate: 50,
  catchRate: 120,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 113,
  baseStats: {
    hp: 63,
    attack: 60,
    defense: 55,
    specialAtt: 50,
    specialDef: 50,
    speed: 71,
  },
  animations: {
    idle: {
      front: "pidgeotto_front_idle",
      back: "pidgeotto_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 36,
      target: "pidgeot",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.gust },
      { level: 1, move: MOVES_DATABASE.sandAttack },
      { level: 5, move: MOVES_DATABASE.sandAttack },
      { level: 12, move: MOVES_DATABASE.quickAttack },
      { level: 21, move: MOVES_DATABASE.whirlwind },
      { level: 31, move: MOVES_DATABASE.wingAttack },
      { level: 40, move: MOVES_DATABASE.agility },
      { level: 49, move: MOVES_DATABASE.mirrorMove },
    ],
    tmhm: [
      { move: MOVES_DATABASE.razorWind },
      { move: MOVES_DATABASE.whirlwind },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.fly },
    ],
  },
};
