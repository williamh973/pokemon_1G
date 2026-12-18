import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const AERODACTYL_SPECIES = {
  id: "aerodactyl",
  pokedexId: "142",
  name: "PTERA",
  types: ["ROCK", "FLYING"],
  femaleRate: 12.5,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 202,
  baseStats: {
    hp: 80,
    attack: 105,
    defense: 65,
    specialAtt: 60,
    specialDef: 75,
    speed: 130,
  },
  animations: {
    idle: {
      front: "aerodactyl_front_idle",
      back: "aerodactyl_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.acid },
      { level: 8, move: MOVES_DATABASE.agility },
      { level: 15, move: MOVES_DATABASE.bite },
      { level: 22, move: MOVES_DATABASE.supersonic },
      { level: 29, move: MOVES_DATABASE.ancientPower },
      { level: 43, move: MOVES_DATABASE.takeDown },
      { level: 50, move: MOVES_DATABASE.hyperBeam },
      { level: 73, move: MOVES_DATABASE.rockSlide },
    ],
    tmhm: [
      { move: MOVES_DATABASE.razorWind }, // CT02
      { move: MOVES_DATABASE.whirlwind }, // CT04
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.dragonRage }, // CT23
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.fireBlast }, // CT38
      { move: MOVES_DATABASE.swift }, // CT39
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.fly }, // CS02
    ],
  },
};
