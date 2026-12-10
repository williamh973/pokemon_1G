import { DIALOGS_DATABASE } from "../../../../../shareds/dialogs/dialogs.database.js";

export const checkMoveMirrorEffect = (turnManager, sequence, action) => {
  if (
    action.move.effect?.type === "MIRROR" &&
    !turnManager.isMirrorMoveEffectProcessed
  ) {
    const pokemon = action.pokemon;
    const target = action.target;
    const targetLastMove = target.lastMove;

    if (!targetLastMove) {
      turnManager.battleManager.openDialogBox(
        DIALOGS_DATABASE.BATTLE_DIALOGS.pokemonMissMove(
          pokemon.name,
          pokemon.trainerId
        )
      );

      turnManager.wait(() => {
        turnManager.onActionFinished(sequence);
      }, turnManager.state);

      return true;
    }

    turnManager.isMirrorMoveEffectProcessed = true;

    action.move = targetLastMove;

    turnManager.executeMove(sequence, action);
  }
};
