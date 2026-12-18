import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MOLTRES_SPECIES = {
  id: "moltres",
  pokedexId: "001",
  name: "SULFURA",
  types: ["FIRE", "FLYING"],
  femaleRate: 0,
  catchRate: 3,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 217,
  baseStats: {
    hp: 90,
    attack: 100,
    defense: 90,
    specialAtt: 125,
    specialDef: 85,
    speed: 90,
  },
  animations: {
    idle: {
      front: "moltres_front_idle",
      back: "moltres_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.ember },
      { level: 1, move: MOVES_DATABASE.fireSpin },
      { level: 28, move: MOVES_DATABASE.agility },
      { level: 34, move: MOVES_DATABASE.flamethrower },
      { level: 40, move: MOVES_DATABASE.ancientPower },
    ],
    tmhm: [
      { move: MOVES_DATABASE.razorWind }, // CT02
      { move: MOVES_DATABASE.whirlwind }, // CT04
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.bubbleBeam }, // CT11
      { move: MOVES_DATABASE.ember }, // CT12
      { move: MOVES_DATABASE.flamethrower }, // CT13
      { move: MOVES_DATABASE.fireBlast }, // CT14
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.swift }, // CT39
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.fly }, // CS02
    ],
  },
};
