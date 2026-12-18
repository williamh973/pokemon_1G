import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const KANGASKHAN_SPECIES = {
  id: "kangaskhan",
  pokedexId: "115",
  name: "KANGOUREX",
  types: ["NORMAL"],
  femaleRate: 100,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 175,
  baseStats: {
    hp: 105,
    attack: 95,
    defense: 80,
    specialAtt: 40,
    specialDef: 80,
    speed: 90,
  },
  animations: {
    idle: {
      front: "kangaskhan_front_idle",
      back: "kangaskhan_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.focusEnergy },
      { level: 1, move: MOVES_DATABASE.cometPunch },
      { level: 26, move: MOVES_DATABASE.bite },
      { level: 31, move: MOVES_DATABASE.uppercut },
      { level: 36, move: MOVES_DATABASE.megaPunch },
      { level: 41, move: MOVES_DATABASE.leer },
      { level: 49, move: MOVES_DATABASE.roar },
    ],
    tmhm: [
      { move: MOVES_DATABASE.megaPunch }, // CT01
      { move: MOVES_DATABASE.megaKick }, // CT05
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.bodySlam }, // CT08
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.bubbleBeam }, // CT11
      { move: MOVES_DATABASE.watergun }, // CT12
      { move: MOVES_DATABASE.iceBeam }, // CT13
      { move: MOVES_DATABASE.blizzard }, // CT14
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.submission }, // CT17
      { move: MOVES_DATABASE.counter }, // CT18
      { move: MOVES_DATABASE.seismictoss }, // CT19
      { move: MOVES_DATABASE.thunderBolt }, // CT24
      { move: MOVES_DATABASE.thunder }, // CT25
      { move: MOVES_DATABASE.earthquake }, // CT26
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.fireBlast }, // CT38
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.rockSlide }, // CT48
      { move: MOVES_DATABASE.surf }, // CS03
      { move: MOVES_DATABASE.strength }, // CS04
    ],
  },
};
