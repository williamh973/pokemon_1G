import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const ZUBAT_SPECIES = {
  id: "zubat",
  pokedexId: "041",
  name: "NOSFERAPTI",
  types: ["POISON", "FLYING"],
  femaleRate: 50,
  catchRate: 255,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 54,
  baseStats: {
    hp: 40,
    attack: 45,
    defense: 35,
    specialAtt: 30,
    specialDef: 40,
    speed: 55,
  },
  animations: {
    idle: {
      front: "zubat_front_idle",
      back: "zubat_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 22, target: "golbat" }],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.leechLife },
      { level: 10, move: MOVES_DATABASE.supersonic },
      { level: 15, move: MOVES_DATABASE.bite },
      { level: 21, move: MOVES_DATABASE.confuseRay },
      { level: 28, move: MOVES_DATABASE.wingAttack },
      { level: 36, move: MOVES_DATABASE.haze },
    ],

    tmhm: [
      { move: MOVES_DATABASE.razorWind },
      { move: MOVES_DATABASE.whirlwind },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.rest },
    ],
  },
};
