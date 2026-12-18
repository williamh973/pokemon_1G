import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MEW_SPECIES = {
  id: "mew",
  pokedexId: "151",
  name: "MEW",
  types: ["PSYCHIC"],
  femaleRate: 0,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 64,
  baseStats: {
    hp: 100,
    attack: 100,
    defense: 100,
    specialAtt: 100,
    specialDef: 100,
    speed: 100,
  },
  animations: {
    idle: {
      front: "mew_front_idle",
      back: "mew_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.pound },
      { level: 10, move: MOVES_DATABASE.barrier },
      { level: 20, move: MOVES_DATABASE.megaPunch },
      { level: 30, move: MOVES_DATABASE.metronome },
      { level: 40, move: MOVES_DATABASE.psychic },
    ],
    tmhm: [
      { move: MOVES_DATABASE.megaPunch }, // CT01
      { move: MOVES_DATABASE.razorWind }, // CT02
      { move: MOVES_DATABASE.swordsDance }, // CT03
      { move: MOVES_DATABASE.whirlwind }, // CT04
      { move: MOVES_DATABASE.megaKick }, // CT05
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.hornDrill }, // CT07
      { move: MOVES_DATABASE.bodySlam }, // CT08
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.bubbleBeam }, // CT11
      { move: MOVES_DATABASE.watergun }, // CT12
      { move: MOVES_DATABASE.iceBeam }, // CT13
      { move: MOVES_DATABASE.blizzard }, // CT14
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.payday }, // CT16
      { move: MOVES_DATABASE.submission }, // CT17
      { move: MOVES_DATABASE.counter }, // CT18
      { move: MOVES_DATABASE.seismictoss }, // CT19
      { move: MOVES_DATABASE.megaDrain }, // CT21
      { move: MOVES_DATABASE.solarBeam }, // CT22
      { move: MOVES_DATABASE.dragonRage }, // CT23
      { move: MOVES_DATABASE.thunderBolt }, // CT24
      { move: MOVES_DATABASE.thunder }, // CT25
      { move: MOVES_DATABASE.dig }, // CT28
      { move: MOVES_DATABASE.psychic }, // CT29
      { move: MOVES_DATABASE.teleport }, // CT30
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.metronome }, // CT35
      { move: MOVES_DATABASE.selfDestruct }, // CT36
      { move: MOVES_DATABASE.eggBomb }, // CT37
      { move: MOVES_DATABASE.fireBlast }, // CT38
      { move: MOVES_DATABASE.swift }, // CT39
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.softBoiled }, // CT41
      { move: MOVES_DATABASE.dreamEater }, // CT42
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.thunderWave }, // CT45
      { move: MOVES_DATABASE.psywave }, // CT46
      { move: MOVES_DATABASE.explosion }, // CT47
      { move: MOVES_DATABASE.rockSlide }, // CT48
      { move: MOVES_DATABASE.triAttack }, // CT49

      { move: MOVES_DATABASE.cut }, // CS01
      { move: MOVES_DATABASE.fly }, // CS02
      { move: MOVES_DATABASE.surf }, // CS03
      { move: MOVES_DATABASE.strength }, // CS04
      { move: MOVES_DATABASE.flash }, // CS05
    ],
  },
};
