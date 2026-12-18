import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const JOLTEON_SPECIES = {
  id: "jolteon",
  pokedexId: "135",
  name: "VOLTALI",
  types: ["ELECTRIC"],
  femaleRate: 12.5,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 197,
  baseStats: {
    hp: 65,
    attack: 65,
    defense: 60,
    specialAtt: 110,
    specialDef: 95,
    speed: 130,
  },
  animations: {
    idle: {
      front: "jolteon_front_idle",
      back: "jolteon_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.tailWhip },
      { level: 8, move: MOVES_DATABASE.sandAttack },
      { level: 16, move: MOVES_DATABASE.thundershock },
      { level: 23, move: MOVES_DATABASE.quickAttack },
      { level: 30, move: MOVES_DATABASE.doubleEdge },
      { level: 36, move: MOVES_DATABASE.pinMissile },
      { level: 42, move: MOVES_DATABASE.thunderWave },
      { level: 47, move: MOVES_DATABASE.agility },
      { level: 52, move: MOVES_DATABASE.thunder },
      { level: 58, move: MOVES_DATABASE.doublekick },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.bodySlam }, // CT08
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.bubbleBeam }, // CT11
      { move: MOVES_DATABASE.thundershock }, // CT12
      { move: MOVES_DATABASE.thunderBolt }, // CT13
      { move: MOVES_DATABASE.thunder }, // CT14
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.swift }, // CT39
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.thunderWave }, // CS03
    ],
  },
};
