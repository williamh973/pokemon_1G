import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const ARTICUNO_SPECIES = {
  id: "articuno",
  pokedexId: "144",
  name: "ARTIKODIN",
  types: ["ICE", "FLYING"],
  femaleRate: 0,
  catchRate: 3,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 215,
  baseStats: {
    hp: 90,
    attack: 85,
    defense: 100,
    specialAtt: 95,
    specialDef: 125,
    speed: 85,
  },
  animations: {
    idle: {
      front: "articuno_front_idle",
      back: "articuno_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.gust },
      { level: 13, move: MOVES_DATABASE.mist },
      { level: 25, move: MOVES_DATABASE.agility },
      { level: 33, move: MOVES_DATABASE.ancientPower },
      { level: 49, move: MOVES_DATABASE.iceBeam },
      { level: 61, move: MOVES_DATABASE.reflect },
      { level: 73, move: MOVES_DATABASE.blizzard },
    ],
    tmhm: [
      { move: MOVES_DATABASE.razorWind }, // CT02
      { move: MOVES_DATABASE.whirlwind }, // CT04
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.bubbleBeam }, // CT11
      { move: MOVES_DATABASE.watergun }, // CT12
      { move: MOVES_DATABASE.iceBeam }, // CT13
      { move: MOVES_DATABASE.blizzard }, // CT14
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.swift }, // CT39
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.fly }, // CS02
    ],
  },
};
