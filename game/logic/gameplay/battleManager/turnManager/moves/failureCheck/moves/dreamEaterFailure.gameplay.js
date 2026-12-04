import { DIALOGS_DATABASE } from "../../../../../../../shareds/dialogs/dialogs.database.js";

export const dreamEaterFailure = (turnManager, sequence, move, target) => {
  if (
    move.id === "dreamEater" &&
    target.status !== move.effect?.condition?.status
  ) {
    turnManager.battleManager.openDialogBox(
      DIALOGS_DATABASE.BATTLE_DIALOGS.dreamEaterNoEffect(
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
