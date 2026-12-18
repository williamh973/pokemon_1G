import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const DRAGONAIR_SPECIES = {
  id: "dragonair",
  pokedexId: "148",
  name: "DRACO",
  types: ["DRAGON"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 144,
  baseStats: {
    hp: 61,
    attack: 84,
    defense: 65,
    specialAtt: 70,
    specialDef: 70,
    speed: 70,
  },
  animations: {
    idle: {
      front: "dragonair_front_idle",
      back: "dragonair_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 55,
      target: "dragonite",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.wrap },
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 8, move: MOVES_DATABASE.thunderWave },
      { level: 22, move: MOVES_DATABASE.dragonRage },
      { level: 29, move: MOVES_DATABASE.slam },
      { level: 38, move: MOVES_DATABASE.agility },
      { level: 65, move: MOVES_DATABASE.hyperBeam },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.bodySlam }, // CT08
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.bubbleBeam }, // CT11
      { move: MOVES_DATABASE.watergun }, // CT12
      { move: MOVES_DATABASE.iceBeam }, // CT13
      { move: MOVES_DATABASE.blizzard }, // CT14
      { move: MOVES_DATABASE.dragonRage }, // CT23
      { move: MOVES_DATABASE.thunderBolt }, // CT24
      { move: MOVES_DATABASE.thunder }, // CT25
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.fireBlast }, // CT38
      { move: MOVES_DATABASE.swift }, // CT39
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.surf }, // CS03
    ],
  },
};
