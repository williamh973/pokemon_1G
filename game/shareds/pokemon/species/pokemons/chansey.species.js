import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const CHANSEY_SPECIES = {
  id: "chansey",
  pokedexId: "113",
  name: "LEVEINARD",
  types: ["NORMAL"],
  femaleRate: 100,
  catchRate: 30,
  growthRate: GROWTH_RATES_DATABASE.FAST,
  baseExp: 255,
  baseStats: {
    hp: 250,
    attack: 5,
    defense: 5,
    specialAtt: 35,
    specialDef: 105,
    speed: 50,
  },
  animations: {
    idle: {
      front: "chansey_front_idle",
      back: "chansey_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.pound },
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 5, move: MOVES_DATABASE.tailWhip },
      { level: 13, move: MOVES_DATABASE.softBoiled },
      { level: 17, move: MOVES_DATABASE.doubleSlap },
      { level: 23, move: MOVES_DATABASE.minimize },
      { level: 29, move: MOVES_DATABASE.sing },
      { level: 35, move: MOVES_DATABASE.eggBomb },
      { level: 41, move: MOVES_DATABASE.defensecurl },
      { level: 49, move: MOVES_DATABASE.lightScreen },
      { level: 57, move: MOVES_DATABASE.doubleEdge },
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
      { move: MOVES_DATABASE.solarBeam }, // CT22
      { move: MOVES_DATABASE.thunderBolt }, // CT24
      { move: MOVES_DATABASE.thunder }, // CT25
      { move: MOVES_DATABASE.psychic }, // CT29
      { move: MOVES_DATABASE.teleport }, // CT30
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.metronome }, // CT35
      { move: MOVES_DATABASE.eggBomb }, // CT37
      { move: MOVES_DATABASE.fireBlast }, // CT38
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.softBoiled }, // CT41
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.thunderWave }, // CT45
      { move: MOVES_DATABASE.psywave }, // CT46
      { move: MOVES_DATABASE.triAttack }, // CT49
      { move: MOVES_DATABASE.strength }, // CS04
      { move: MOVES_DATABASE.flash }, // CS05
    ],
  },
};
