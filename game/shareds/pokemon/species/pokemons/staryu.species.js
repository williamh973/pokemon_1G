import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const STARYU_SPECIES = {
  id: "staryu",
  pokedexId: "120",
  name: "STARI",
  types: ["WATER"],
  femaleRate: 0,
  catchRate: 225,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 106,
  baseStats: {
    hp: 30,
    attack: 45,
    defense: 55,
    specialAtt: 70,
    specialDef: 55,
    speed: 85,
  },
  animations: {
    idle: {
      front: "staryu_front_idle",
      back: "staryu_back_idle",
    },
  },
  evolutions: [
    {
      method: "item",
      item: "waterStone",
      target: "starmie",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.harden },
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 6, move: MOVES_DATABASE.watergun },
      { level: 15, move: MOVES_DATABASE.recover },
      { level: 24, move: MOVES_DATABASE.swift },
      { level: 28, move: MOVES_DATABASE.bubbleBeam },
      { level: 33, move: MOVES_DATABASE.minimize },
      { level: 37, move: MOVES_DATABASE.lightScreen },
      { level: 46, move: MOVES_DATABASE.hydroPump },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.bubbleBeam }, // CT11
      { move: MOVES_DATABASE.watergun }, // CT12
      { move: MOVES_DATABASE.iceBeam }, // CT13
      { move: MOVES_DATABASE.blizzard }, // CT14
      { move: MOVES_DATABASE.thunderBolt }, // CT24
      { move: MOVES_DATABASE.thunder }, // CT25
      { move: MOVES_DATABASE.psychic }, // CT29
      { move: MOVES_DATABASE.teleport }, // CT30
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.swift }, // CT39
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.thunderWave }, // CT45
      { move: MOVES_DATABASE.psywave }, // CT46
      { move: MOVES_DATABASE.triAttack }, // CT49
      { move: MOVES_DATABASE.surf }, // CS03
      { move: MOVES_DATABASE.flash }, // CS05
    ],
  },
};
