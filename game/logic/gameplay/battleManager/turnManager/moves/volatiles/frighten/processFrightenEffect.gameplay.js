import { DIALOGS_DATABASE } from "../../../../../../../shareds/dialogs/dialogs.database.js";
import { resetRampingVolatile } from "../rampage/resetRampingVolatile.gameplay.js";

const deduceConfusionTurn = (pokemon) => {
  pokemon.volatils.confusionTurns -= 1;
};

const checkConfusionNoMore = (turnManager, pokemon, action, sequence) => {
  if (pokemon.volatils.confusionTurns === 0) {
    processConfusionEffect(turnManager, sequence, action, {
      hasConfusedNoMore: true,
    });
  }
};

export const processFrightenEffect = (
  turnManager,
  pokemon,
  action,
  sequence
) => {
  turnManager.battleManager.openDialogBox(
    DIALOGS_DATABASE.BATTLE_DIALOGS.isFrighten(pokemon.name, pokemon.trainerId)
  );

  turnManager.waitForAction(() => {
    pokemon.volatils.isFrighten = false;

    if (pokemon.volatils.confusionTurns > 0) {
      deduceConfusionTurn(pokemon);
      checkConfusionNoMore(turnManager, pokemon, action, sequence);
    }

    if (pokemon.volatils.isRamping) resetRampingVolatile(pokemon);

    turnManager.onActionFinished(sequence);
  }, turnManager.state);
};
