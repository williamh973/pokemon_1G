import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MAGMAR_SPECIES = {
  id: "magmar",
  pokedexId: "126",
  name: "MAGMAR",
  types: ["FIRE"],
  femaleRate: 25,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 167,
  baseStats: {
    hp: 65,
    attack: 95,
    defense: 57,
    specialAtt: 100,
    specialDef: 85,
    speed: 93,
  },
  animations: {
    idle: {
      front: "magmar_front_idle",
      back: "magmar_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.ember },
      { level: 1, move: MOVES_DATABASE.firePunch },
      { level: 7, move: MOVES_DATABASE.leer },
      { level: 13, move: MOVES_DATABASE.smog },
      { level: 19, move: MOVES_DATABASE.firePunch },
      { level: 25, move: MOVES_DATABASE.smokescreen },
      { level: 41, move: MOVES_DATABASE.flamethrower },
      { level: 49, move: MOVES_DATABASE.confuseRay },
      { level: 57, move: MOVES_DATABASE.fireBlast },
    ],
    tmhm: [
      { move: MOVES_DATABASE.megaPunch }, // CT01
      { move: MOVES_DATABASE.megaKick }, // CT05
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.bodySlam }, // CT08
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.submission }, // CT17
      { move: MOVES_DATABASE.counter }, // CT18
      { move: MOVES_DATABASE.seismictoss }, // CT19
      { move: MOVES_DATABASE.psychic }, // CT29
      { move: MOVES_DATABASE.teleport }, // CT30
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.metronome }, // CT35
      { move: MOVES_DATABASE.fireBlast }, // CT38
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.psywave }, // CT46
      { move: MOVES_DATABASE.strength }, // CS04
    ],
  },
};
