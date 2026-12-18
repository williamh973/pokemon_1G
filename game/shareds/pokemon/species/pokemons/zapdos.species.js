import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const ZAPDOS_SPECIES = {
  id: "zapdos",
  pokedexId: "145",
  name: "ELECTHOR",
  types: ["ELECTRIC", "FLYING"],
  femaleRate: 0,
  catchRate: 3,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 216,
  baseStats: {
    hp: 90,
    attack: 90,
    defense: 85,
    specialAtt: 125,
    specialDef: 90,
    speed: 100,
  },
  animations: {
    idle: {
      front: "zapdos_front_idle",
      back: "zapdos_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.acid },
      { level: 1, move: MOVES_DATABASE.thundershock },
      { level: 13, move: MOVES_DATABASE.thunderWave },
      { level: 25, move: MOVES_DATABASE.agility },
      { level: 33, move: MOVES_DATABASE.ancientPower },
      { level: 49, move: MOVES_DATABASE.drillPeck },
      { level: 73, move: MOVES_DATABASE.lightScreen },
      { level: 85, move: MOVES_DATABASE.thunder },
    ],
    tmhm: [
      { move: MOVES_DATABASE.razorWind }, // CT02
      { move: MOVES_DATABASE.whirlwind }, // CT04
      { move: MOVES_DATABASE.toxic }, // CT06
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
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.fly }, // CS02
    ],
  },
};
