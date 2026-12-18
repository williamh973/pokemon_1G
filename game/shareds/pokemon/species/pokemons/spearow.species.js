import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const SPEAROW_SPECIES = {
  id: "spearow",

  pokedexId: "021",

  name: "PIAFABEC",

  types: ["NORMAL", "FLYING"],

  femaleRate: 50,

  catchRate: 255,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,

  baseExp: 58,

  baseStats: {
    hp: 40,
    attack: 60,
    defense: 30,
    specialAtt: 31,
    specialDef: 31,
    speed: 70,
  },

  animations: {
    idle: {
      front: "spearow_front_idle",
      back: "spearow_back_idle",
    },
  },

  evolutions: [
    {
      method: "level",
      level: 20,
      target: "fearow",
    },
  ],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.peck },
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 9, move: MOVES_DATABASE.leer },
      { level: 15, move: MOVES_DATABASE.furyAttack },
      { level: 22, move: MOVES_DATABASE.mirrorMove },
      { level: 29, move: MOVES_DATABASE.drillPeck },
      { level: 36, move: MOVES_DATABASE.agility },
    ],

    tmhm: [
      { move: MOVES_DATABASE.razorWind },
      { move: MOVES_DATABASE.whirlwind },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.fly },
    ],
  },
};
