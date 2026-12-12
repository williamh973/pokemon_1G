import { DIALOGS_DATABASE } from "../../../../../../../shareds/dialogs/dialogs.database.js";

const STAT_TO_SCREEN = {
  defense: "reflect",
  specialDef: "lightScreen",
};

export const teamProtectFailure = (turnManager, sequence, action) => {
  const move = action.move;
  if (move?.effect?.type !== "TEAM_PROTECT") return false;

  const pokemon = action.pokemon;
  const sideKey = pokemon?.trainerId ? "player" : "enemy";
  const screenKey = STAT_TO_SCREEN[move?.effect?.stat];

  if (!screenKey) return false;

  if (turnManager.sides[sideKey][screenKey] > 0) {
    turnManager.battleManager.openDialogBox(
      DIALOGS_DATABASE.BATTLE_DIALOGS.pokemonMissMove(
        pokemon.name,
        pokemon.trainerId
      )
    );

    turnManager.waitForAction(() => {
      turnManager.onActionFinished(sequence);
    }, turnManager.state);

    return true;
  }

  return false;
};
