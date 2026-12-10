import { processConfusionEffect } from "./confusion/processConfusionEffect.gameplay.js";
import { executeChargedMoveFirstPhase } from "./chargedMoves/executeChargedMoveFirstPhase.gameplay.js";
import { processVolatileEffect } from "./processVolatileEffect.gameplay.js";
import { processFrightenEffect } from "./frighten/processFrightenEffect.gameplay.js";

export const processActionVolatile = (turnManager, sequence, action) => {
  const processVolatileResult = processVolatileEffect(turnManager, action);

  if (!processVolatileResult.isAffected) return false;

  const pokemon = action.pokemon;

  console.log(
    `[VOLATILE] ${pokemon.name} ${pokemon.trainerId ? "" : "ennemi "}| ` +
      `isLeeched = ${pokemon.volatils.isLeeched} | ` +
      `isRamping = ${pokemon.volatils.isRamping} | ` +
      `rampageTurns = ${pokemon.volatils.rampageTurns} | ` +
      `confusionTurns = ${pokemon.volatils.confusionTurns} | ` +
      `isFrighten = ${pokemon.volatils.isFrighten} | ` +
      `chargedMove = ${pokemon.chargedMove.move?.id} , ` +
      `chargedMoveAnimationPhase = ${pokemon.chargedMove.animationPhase} | ` +
      `canUseMove=${processVolatileResult.canUseMove}`
  );

  switch (processVolatileResult.volatile) {
    case "FRIGHTEN":
      processFrightenEffect(turnManager, pokemon, action, sequence);
      break;

    case "CONFUSION":
      processConfusionEffect(
        turnManager,
        sequence,
        action,
        processVolatileResult
      );
      break;

    case "CHARGED_MOVE":
      return executeChargedMoveFirstPhase(
        turnManager,
        action,
        processVolatileResult,
        sequence
      );

    default:
      break;
  }

  return true;
};
