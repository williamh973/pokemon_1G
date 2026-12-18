import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MACHAMP_SPECIES = {
  id: "machamp",
  pokedexId: "068",
  name: "MACKOGNEUR",
  types: ["FIGHT"],
  femaleRate: 25,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 193,
  baseStats: {
    hp: 90,
    attack: 130,
    defense: 80,
    specialAtt: 65,
    specialDef: 85,
    speed: 55,
  },
  animations: {
    idle: {
      front: "machamp_front_idle",
      back: "machamp_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.focusEnergy },
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 1, move: MOVES_DATABASE.lowKik },
      { level: 7, move: MOVES_DATABASE.focusEnergy },
      { level: 13, move: MOVES_DATABASE.karateChop },
      { level: 19, move: MOVES_DATABASE.seismictoss },
      { level: 41, move: MOVES_DATABASE.submission },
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
