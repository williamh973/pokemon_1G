import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const PORYGON_SPECIES = {
  id: "porygon",
  pokedexId: "137",
  name: "PORYGON",
  types: ["NORMAL"],
  femaleRate: 0,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 130,
  baseStats: {
    hp: 65,
    attack: 60,
    defense: 70,
    specialAtt: 85,
    specialDef: 75,
    speed: 40,
  },
  animations: {
    idle: {
      front: "porygon_front_idle",
      back: "porygon_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.confusion },
      { level: 9, move: MOVES_DATABASE.agility },
      { level: 12, move: MOVES_DATABASE.psybeam },
      { level: 18, move: MOVES_DATABASE.barrier },
      { level: 20, move: MOVES_DATABASE.recover },
      { level: 36, move: MOVES_DATABASE.triAttack },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.iceBeam }, // CT13
      { move: MOVES_DATABASE.blizzard }, // CT14
      { move: MOVES_DATABASE.hyperBeam }, // CT15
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
      { move: MOVES_DATABASE.flash }, // CS05
    ],
  },
};
