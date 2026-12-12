import {
  random,
  randomBetween,
} from "../../../../../../shareds/utils/math/math.utils.js";
import { resetRampingVolatile } from "./rampage/resetRampingVolatile.gameplay.js";

const applyConfusion = (pokemon) => {
  pokemon.volatils.confusionTurns = randomBetween(2, 5);
};

export const modifyVolatile = (action, volatile) => {
  const pokemon = action.pokemon;
  const target = action.target;
  const move = action.move;

  switch (volatile) {
    case "RAMPAGE":
      if (pokemon.volatils.isRamping && pokemon.volatils.rampageTurns === 0) {
        applyConfusion(pokemon);
        resetRampingVolatile(pokemon);

        return {
          isAffected: false,
          turns: pokemon.volatils.rampageTurns,
          isRamping: pokemon.volatils.isRamping,
          lockedMove: pokemon.volatils.lockedMove,
          pokemon,
          volatile,
        };
      }

      if (pokemon.volatils.isRamping && pokemon.volatils.rampageTurns >= 1)
        return {
          isAffected: true,
          turns: pokemon.volatils.rampageTurns,
          pokemon,
          volatile,
        };

      const minCount = move.effect?.minCount;
      const maxCount = move.effect?.maxCount;

      pokemon.volatils.rampageTurns = randomBetween(minCount, maxCount);
      pokemon.volatils.isRamping = true;
      pokemon.volatils.lockedMove = move;

      return {
        isAffected: true,
        turns: pokemon.volatils.rampageTurns,
        pokemon,
        volatile,
      };

    case "LEECH":
      if (target.volatils.isLeeched) return;

      target.volatils.isLeeched = true;

      return {
        isAffected: true,
        target,
        volatile,
      };

    case "DISABLED_LAST_MOVE":
      if (!target.lastMove || !target.lastMove.enabled)
        return {
          isAffected: false,
          target,
          volatile,
        };

      target.volatils.disabledMove = target.lastMove;
      target.volatils.disabledMove.enabled = false;
      target.volatils.disabledTurns = 4;

      return {
        isAffected: true,
        target,
        volatile,
      };

    case "CONFUSION":
      if (target.volatils.confusionTurns >= 1)
        return {
          alreadyConfusing: true,
          target,
          volatile,
        };

      applyConfusion(target);
      break;

    case "FRIGHTEN":
      if (random(action.move.effect?.percentage))
        action.target.volatils.isFrighten = true;
      break;

    case "FOCUS_ENERGY":
      if (pokemon.volatils.hasBoostedByFocusEnergy)
        return {
          alreadyBoostedByFocusEnergy: true,
          pokemon,
          volatile,
        };

      pokemon.volatils.hasBoostedByFocusEnergy = true;
      break;
    default:
      break;
  }

  return {
    pokemon,
    target,
    volatile,
  };
};
