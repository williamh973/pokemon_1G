import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const CHARMANDER_SPECIES = {
  id: "charmander",
  pokedexId: "004",
  name: "SALAMÈCHE",
  types: ["FIRE"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 65,
  baseStats: {
    hp: 39,
    attack: 52,
    defense: 43,
    specialAtt: 60,
    specialDef: 50,
    speed: 65,
  },
  animations: {
    idle: {
      front: "charmander_front_idle",
      back: "charmander_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 16, target: "charmeleon" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 9, move: MOVES_DATABASE.ember },
      { level: 14, move: MOVES_DATABASE.smokescreen },
      { level: 22, move: MOVES_DATABASE.leer },
      { level: 30, move: MOVES_DATABASE.slash },
      { level: 38, move: MOVES_DATABASE.flamethrower },
      { level: 43, move: MOVES_DATABASE.dragonRage },
      { level: 46, move: MOVES_DATABASE.fireSpin },
    ],

    tmhm: [
      { move: MOVES_DATABASE.megaPunch },
      { move: MOVES_DATABASE.swordsDance },
      { move: MOVES_DATABASE.megaKick },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.submission },
      { move: MOVES_DATABASE.counter },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.dragonRage },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.cut },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
