import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const PIKACHU_SPECIES = {
  id: "pikachu",
  pokedexId: "025",
  name: "PIKACHU",
  types: ["ELECTRIC"],
  femaleRate: 50,
  catchRate: 190,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 112,

  baseStats: {
    hp: 35,
    attack: 55,
    defense: 30,
    specialAtt: 50,
    specialDef: 40,
    speed: 90,
  },

  animations: {
    idle: {
      front: "pikachu_front_idle",
      back: "pikachu_back_idle",
    },
  },

  evolutions: [
    {
      method: "item",
      item: "ThunderStone",
      target: "raichu",
    },
  ],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.thundershock },
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 9, move: MOVES_DATABASE.thunderWave },
      { level: 16, move: MOVES_DATABASE.quickAttack },
      { level: 26, move: MOVES_DATABASE.swift },
      { level: 33, move: MOVES_DATABASE.agility },
      { level: 39, move: MOVES_DATABASE.lightScreen },
      { level: 43, move: MOVES_DATABASE.thunderBolt },
      { level: 49, move: MOVES_DATABASE.doubleTeam },
      { level: 57, move: MOVES_DATABASE.thunder },
    ],

    tmhm: [
      { move: MOVES_DATABASE.megaPunch },
      { move: MOVES_DATABASE.megaKick },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.payday },
      { move: MOVES_DATABASE.submission },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.thunderWave },
      { move: MOVES_DATABASE.flash },
    ],
  },
};
