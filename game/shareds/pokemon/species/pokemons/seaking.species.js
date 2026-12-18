import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const SEAKING_SPECIES = {
  id: "seaking",
  pokedexId: "119",
  name: "POISSOROY",
  types: ["WATER"],
  femaleRate: 50,
  catchRate: 60,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 170,
  baseStats: {
    hp: 80,
    attack: 92,
    defense: 65,
    specialAtt: 65,
    specialDef: 80,
    speed: 68,
  },
  animations: {
    idle: {
      front: "seaking_front_idle",
      back: "seaking_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tailWhip },
      { level: 1, move: MOVES_DATABASE.peck },
      { level: 10, move: MOVES_DATABASE.supersonic },
      { level: 15, move: MOVES_DATABASE.hornAttack },
      { level: 29, move: MOVES_DATABASE.furyAttack },
      { level: 38, move: MOVES_DATABASE.waterfall },
      { level: 43, move: MOVES_DATABASE.hornDrill },
      { level: 52, move: MOVES_DATABASE.agility },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.hornDrill }, // CT07
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.bubbleBeam }, // CT11
      { move: MOVES_DATABASE.watergun }, // CT12
      { move: MOVES_DATABASE.iceBeam }, // CT13
      { move: MOVES_DATABASE.blizzard }, // CT14
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.swift }, // CT39
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.surf }, // CS03
    ],
  },
};
