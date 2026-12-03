import { DIALOGS_DATABASE } from "../../../../../../../shareds/dialogs/dialogs.database.js";

export const executeMoveDialog = (turnManager, action) => {
  turnManager.battleManager.openDialogBox(
    DIALOGS_DATABASE.BATTLE_DIALOGS.executeMoveDialog(
      action.pokemon.name,
      action.trainerId,
      action.move.name
    )
  );

  console.log(
    DIALOGS_DATABASE.BATTLE_DIALOGS.executeMoveDialog(
      action.pokemon.name,
      action.trainerId,
      action.move.name
    )
  );
};
