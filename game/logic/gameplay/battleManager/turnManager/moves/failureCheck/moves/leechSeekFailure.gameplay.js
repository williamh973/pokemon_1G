import { DIALOGS_DATABASE } from "../../../../../../../shareds/dialogs/dialogs.database.js";

export const leechSeekFailure = (turnManager, sequence, move, target) => {
  if (
    move.id === "leechSeed" &&
    target.volatils.isLeeched &&
    !move.effect?.condition?.isRepeatable
  ) {
    turnManager.battleManager.openDialogBox(
      DIALOGS_DATABASE.BATTLE_DIALOGS.alreadyInfectedByLeechSeed(
        target.name,
        target.trainerId
      )
    );

    turnManager.waitForAction(() => {
      turnManager.onActionFinished(sequence);
    }, turnManager.state);

    return true;
  }
};
