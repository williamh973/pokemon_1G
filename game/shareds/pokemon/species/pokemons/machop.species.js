import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MACHOP_SPECIES = {
  id: "machop",
  pokedexId: "066",
  name: "MACHOC",
  types: ["FIGHT"],
  femaleRate: 25,
  catchRate: 180,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 88,
  baseStats: {
    hp: 70,
    attack: 80,
    defense: 50,
    specialAtt: 35,
    specialDef: 35,
    speed: 35,
  },
  animations: {
    idle: {
      front: "machop_front_idle",
      back: "machop_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 28, target: "machoke" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 1, move: MOVES_DATABASE.lowKik },
      { level: 7, move: MOVES_DATABASE.focusEnergy },
      { level: 13, move: MOVES_DATABASE.karateChop },
      { level: 19, move: MOVES_DATABASE.seismictoss },
      { level: 37, move: MOVES_DATABASE.submission },
      { level: 43, move: MOVES_DATABASE.scaryFace },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.flamethrower },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.strength },
      { move: MOVES_DATABASE.icePunch },
      { move: MOVES_DATABASE.firePunch },
      { move: MOVES_DATABASE.thunderPunch },
      { move: MOVES_DATABASE.megaPunch },
    ],
  },
};
