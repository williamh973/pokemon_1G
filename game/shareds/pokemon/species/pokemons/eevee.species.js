import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const EEVEE_SPECIES = {
  id: "eevee",
  pokedexId: "133",
  name: "EVOLI",
  types: ["NORMAL"],
  femaleRate: 12.5,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 92,
  baseStats: {
    hp: 55,
    attack: 55,
    defense: 50,
    specialAtt: 45,
    specialDef: 65,
    speed: 55,
  },
  animations: {
    idle: {
      front: "eevee_front_idle",
      back: "eevee_back_idle",
    },
  },
  evolutions: [
    {
      method: "item",
      item: "waterStone",
      target: "vaporeon",
    },
    {
      method: "item",
      item: "thunderStone",
      target: "jolteon",
    },
    {
      method: "item",
      item: "fireStone",
      target: "flareon",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.tailWhip },
      { level: 8, move: MOVES_DATABASE.sandAttack },
      { level: 16, move: MOVES_DATABASE.growl },
      { level: 23, move: MOVES_DATABASE.quickAttack },
      { level: 30, move: MOVES_DATABASE.bite },
      { level: 42, move: MOVES_DATABASE.takeDown },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.bodySlam }, // CT08
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.swift }, // CT39
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
    ],
  },
};
