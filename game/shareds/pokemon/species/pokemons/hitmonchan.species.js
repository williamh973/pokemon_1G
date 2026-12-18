import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const HITMONCHAN_SPECIES = {
  id: "hitmonchan",
  pokedexId: "107",
  name: "TYGNON",
  types: ["FIGHT"],
  femaleRate: 0,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 140,
  baseStats: {
    hp: 50,
    attack: 105,
    defense: 79,
    specialAtt: 35,
    specialDef: 110,
    speed: 76,
  },
  animations: {
    idle: {
      front: "hitmonchan_front_idle",
      back: "hitmonchan_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.cometPunch },
      { level: 1, move: MOVES_DATABASE.agility },
      { level: 33, move: MOVES_DATABASE.firePunch },
      { level: 38, move: MOVES_DATABASE.icePunch },
      { level: 43, move: MOVES_DATABASE.thunderPunch },
      { level: 48, move: MOVES_DATABASE.megaPunch },
      { level: 53, move: MOVES_DATABASE.counter },
      { level: 60, move: MOVES_DATABASE.uppercut },
    ],
    tmhm: [
      { move: MOVES_DATABASE.megaPunch },
      { move: MOVES_DATABASE.megaKick },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.submission },
      { move: MOVES_DATABASE.counter },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.metronome },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
