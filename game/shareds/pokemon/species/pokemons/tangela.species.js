import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const TANGELA_SPECIES = {
  id: "tangela",
  pokedexId: "114",
  name: "SAQUEDENEU",
  types: ["GRASS"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 166,
  baseStats: {
    hp: 65,
    attack: 55,
    defense: 115,
    specialAtt: 100,
    specialDef: 40,
    speed: 60,
  },
  animations: {
    idle: {
      front: "tangela_front_idle",
      back: "tangela_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.constrict },
      { level: 1, move: MOVES_DATABASE.ingrain },
      { level: 4, move: MOVES_DATABASE.sleepPowder },
      { level: 10, move: MOVES_DATABASE.absorb },
      { level: 13, move: MOVES_DATABASE.growth },
      { level: 19, move: MOVES_DATABASE.poisonPowder },
      { level: 22, move: MOVES_DATABASE.vineWhip },
      { level: 24, move: MOVES_DATABASE.ancientPower },
      { level: 28, move: MOVES_DATABASE.bind },
      { level: 31, move: MOVES_DATABASE.megaDrain },
      { level: 37, move: MOVES_DATABASE.stunSpore },
      { level: 40, move: MOVES_DATABASE.slam },
      { level: 46, move: MOVES_DATABASE.tickle },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.gigaDrain },
      { move: MOVES_DATABASE.solarBeam },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.cut },
      { move: MOVES_DATABASE.flash },
      { move: MOVES_DATABASE.swordsDance },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.absorb },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.hyperBeam },
    ],
  },
};
