import { DIALOGS_DATABASE } from "../../../../../../shareds/dialogs/dialogs.database.js";

export const handlerTeamProtectDialogs = (
  turnManager,
  moveEffectResult,
  move
) => {
  const isPlayerPokemon = Boolean(moveEffectResult.pokemon?.trainerId);

  turnManager.battleManager.openDialogBox(
    DIALOGS_DATABASE.BATTLE_DIALOGS.sideProtectedBy(isPlayerPokemon, move.name)
  );
};
