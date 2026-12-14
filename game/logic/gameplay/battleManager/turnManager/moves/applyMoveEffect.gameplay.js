import { random } from "../../../../../shareds/utils/math/math.utils.js";
import { createStatStages } from "../statStages/createStatStages.gameplay.js";
import { handlerStatStagesEffect } from "../statStages/handlerStatStagesEffect.gamplay.js";
import { modifyStatHP } from "../stats/modifyStatHP.gameplay.js";
import { modifyVolatile } from "./volatiles/modifyVolatile.gameplay.js";
import { createMultiHitTurns } from "./volatiles/multiHitMoves/createMultiHitTurns.gameplay.js";

export const applyMoveEffect = (damages, action, sequence) => {
  const pokemon = action.pokemon;
  const target = action.target;
  const move = action.move;
  const effect = move.effect;

  switch (effect?.type) {
    case "FLEE":
      return {
        pokemon: pokemon,
      };

    case "TEAM_PROTECT":
      if (effect?.stat === "defense")
        return {
          stat: "defense",
          turns: effect?.count,
          pokemon,
        };

      if (effect?.stat === "specialDef")
        return {
          stat: "specialDef",
          turns: effect?.count,
          pokemon,
        };
      break;

    case "NEGATES_STAT_STAGE_CHANGE":
      pokemon.statStages = createStatStages();
      target.statStages = createStatStages();

      return { pokemon, target };

    case "STAT_STAGE":
      if (!random(effect.percentage)) return null;

      return handlerStatStagesEffect(effect, action, sequence);

    case "DRAIN":
      if (random(effect?.percentage)) return modifyStatHP(damages, action);
      break;

    case "VOLATILE":
      if (random(effect?.percentage))
        return modifyVolatile(action, effect?.volatile);
      break;

    case "MULTI_HIT":
      if (action.isMultiHitInitialized) return null;

      createMultiHitTurns(pokemon, action);

      action.isMultiHitInitialized = true;

      return null;

    default:
      break;
  }
};
