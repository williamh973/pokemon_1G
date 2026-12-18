import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const PIDGEY_SPECIES = {
  id: "pidgey",
  pokedexId: "016",
  name: "ROUCOOL",
  types: ["FLYING", "NORMAL"],
  femaleRate: 50,
  catchRate: 255,
  growthRate: GROWTH_RATES_DATABASE.FAST,
  baseExp: 55,
  baseStats: {
    hp: 40,
    attack: 45,
    defense: 40,
    specialAtt: 35,
    specialDef: 35,
    speed: 56,
  },
  animations: {
    idle: {
      front: "pidgey_front_idle",
      back: "pidgey_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 18, target: "pidgeotto" }],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.gust },
      { level: 5, move: MOVES_DATABASE.sandAttack },
      { level: 12, move: MOVES_DATABASE.quickAttack },
      { level: 19, move: MOVES_DATABASE.whirlwind },
      { level: 28, move: MOVES_DATABASE.wingAttack },
      { level: 36, move: MOVES_DATABASE.agility },
      { level: 44, move: MOVES_DATABASE.mirrorMove },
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
