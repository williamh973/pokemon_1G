import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MACHOKE_SPECIES = {
  id: "machoke",
  pokedexId: "067",
  name: "MACHOPEUR",
  types: ["FIGHT"],
  femaleRate: 25,
  catchRate: 90,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 146,
  baseStats: {
    hp: 80,
    attack: 100,
    defense: 70,
    specialAtt: 50,
    specialDef: 60,
    speed: 45,
  },
  animations: {
    idle: {
      front: "machoke_front_idle",
      back: "machoke_back_idle",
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
