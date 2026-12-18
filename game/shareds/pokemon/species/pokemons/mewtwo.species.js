import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MEWTWO_SPECIES = {
  id: "mewtwo",
  pokedexId: "150",
  name: "MEWTWO",
  types: ["PSYCHIC"],
  femaleRate: 0,
  catchRate: 3,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 220,
  baseStats: {
    hp: 106,
    attack: 110,
    defense: 90,
    specialAtt: 154,
    specialDef: 90,
    speed: 130,
  },
  animations: {
    idle: {
      front: "mewtwo_front_idle",
      back: "mewtwo_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.disable },
      { level: 1, move: MOVES_DATABASE.ancientPower },
      { level: 8, move: MOVES_DATABASE.swift },
      { level: 15, move: MOVES_DATABASE.psychic },
      { level: 22, move: MOVES_DATABASE.barrier },
      { level: 29, move: MOVES_DATABASE.recover },
      { level: 36, move: MOVES_DATABASE.mist },
      { level: 50, move: MOVES_DATABASE.psychic },
    ],

    tmhm: [
      { move: MOVES_DATABASE.megaPunch }, // CT01 Ultimapoing
      { move: MOVES_DATABASE.megaKick }, // CT05 Ultimawashi
      { move: MOVES_DATABASE.toxic }, // CT06 Toxik
      { move: MOVES_DATABASE.bodySlam }, // CT08 Plaquage
      { move: MOVES_DATABASE.takeDown }, // CT09 Bélier
      { move: MOVES_DATABASE.doubleEdge }, // CT10 Damoclès
      { move: MOVES_DATABASE.bubbleBeam }, // CT11 Bulles d'O
      { move: MOVES_DATABASE.watergun }, // CT12 Pistolet à O
      { move: MOVES_DATABASE.iceBeam }, // CT13 Laser Glace
      { move: MOVES_DATABASE.blizzard }, // CT14 Blizzard
      { move: MOVES_DATABASE.hyperBeam }, // CT15 Ultralaser
      { move: MOVES_DATABASE.payday }, // CT16 Pay Day
      { move: MOVES_DATABASE.submission }, // CT17 Sacrifice
      { move: MOVES_DATABASE.counter }, // CT18 Riposte
      { move: MOVES_DATABASE.seismictoss }, // CT19 Frappe Atlas
      { move: MOVES_DATABASE.solarBeam }, // CT22 Lance-Soleil
      { move: MOVES_DATABASE.thunderBolt }, // CT24 Tonnerre
      { move: MOVES_DATABASE.thunder }, // CT25 Fatal-Foudre
      { move: MOVES_DATABASE.psychic }, // CT29 Psyko
      { move: MOVES_DATABASE.teleport }, // CT30 Téléport
      { move: MOVES_DATABASE.doubleTeam }, // CT32 Reflet
      { move: MOVES_DATABASE.reflect }, // CT33 Protection
      { move: MOVES_DATABASE.metronome }, // CT35 Métronome
      { move: MOVES_DATABASE.selfDestruct }, // CT36 Destruction
      { move: MOVES_DATABASE.fireBlast }, // CT38 Déflagration
      { move: MOVES_DATABASE.skullBash }, // CT40 Coud'Boule
      { move: MOVES_DATABASE.rest }, // CT44 Repos
      { move: MOVES_DATABASE.thunderWave }, // CT45 Cage-Éclair
      { move: MOVES_DATABASE.psywave }, // CT46 Vague Psy
      { move: MOVES_DATABASE.triAttack }, // CT49 Triplattaque

      { move: MOVES_DATABASE.strength }, // CS04 Force
      { move: MOVES_DATABASE.flash }, // CS05 Flash
    ],
  },
};
