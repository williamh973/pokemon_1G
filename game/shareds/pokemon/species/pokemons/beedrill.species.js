import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const BEEDRILL_SPECIES = {
  id: "beedrill",
  pokedexId: "015",
  name: "DARDARGNAN",
  types: ["BUG", "POISON"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 159,
  baseStats: {
    hp: 65,
    attack: 80,
    defense: 40,
    specialAtt: 45,
    specialDef: 80,
    speed: 75,
  },
  animations: {
    idle: {
      front: "beedrill_front_idle",
      back: "beedrill_back_idle",
    },
  },
  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.furyAttack },
      { level: 12, move: MOVES_DATABASE.furyAttack },
      { level: 16, move: MOVES_DATABASE.focusEnergy },
      { level: 20, move: MOVES_DATABASE.twineedle },
      { level: 30, move: MOVES_DATABASE.pinMissile },
      { level: 35, move: MOVES_DATABASE.agility },
    ],

    tmhm: [
      { move: MOVES_DATABASE.swordsDance },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.cut },
    ],
  },
};
