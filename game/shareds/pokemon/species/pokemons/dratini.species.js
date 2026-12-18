import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const DRATINI_SPECIES = {
  id: "dratini",
  pokedexId: "147",
  name: "MINIDRACO",
  types: ["DRAGON"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 60,
  baseStats: {
    hp: 41,
    attack: 64,
    defense: 45,
    specialAtt: 50,
    specialDef: 50,
    speed: 50,
  },
  animations: {
    idle: {
      front: "dratini_front_idle",
      back: "dratini_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 30,
      target: "dragonair",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.wrap },
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 10, move: MOVES_DATABASE.thunderWave },
      { level: 30, move: MOVES_DATABASE.slam },
      { level: 40, move: MOVES_DATABASE.agility },
      { level: 50, move: MOVES_DATABASE.dragonRage },
      { level: 60, move: MOVES_DATABASE.hyperBeam },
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
