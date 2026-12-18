import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MANKEY_SPECIES = {
  id: "mankey",
  pokedexId: "056",
  name: "FEROSINGE",
  types: ["FIGHT"],
  femaleRate: 50,
  catchRate: 190,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 74,
  baseStats: {
    hp: 40,
    attack: 80,
    defense: 35,
    specialAtt: 35,
    specialDef: 45,
    speed: 70,
  },
  animations: {
    idle: {
      front: "mankey_front_idle",
      back: "mankey_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 28, target: "primeape" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 1, move: MOVES_DATABASE.lowKik },
      { level: 15, move: MOVES_DATABASE.karateChop },
      { level: 21, move: MOVES_DATABASE.furySwipes },
      { level: 27, move: MOVES_DATABASE.focusEnergy },
      { level: 33, move: MOVES_DATABASE.seismictoss },
      { level: 39, move: MOVES_DATABASE.thrash },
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
      { move: MOVES_DATABASE.counter },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.metronome },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.rockSlide },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
