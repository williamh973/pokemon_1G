import { DIALOGS_DATABASE } from "../../../../../../shareds/dialogs/dialogs.database.js";

export const handleLeechEffectDialog = (turnManager, target) => {
  turnManager.battleManager.openDialogBox(
    DIALOGS_DATABASE.BATTLE_DIALOGS.infectedByLeechSeed(
      target.name,
      target.trainerId
    )
  );
};
