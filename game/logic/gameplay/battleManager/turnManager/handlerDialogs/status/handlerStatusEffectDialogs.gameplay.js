import { DIALOGS_DATABASE } from "../../../../../../shareds/dialogs/dialogs.database.js";

const getStatusLabel = (status) => {
  const labels = {
    BURN: "brûlé",
    PARALYSIS: "paralysé,\n il peut ne pas attaquer",
    POISON: "empoisonné",
    SLEEP: "en train de s'endormir",
    FREEZE: "gelé",
  };

  return labels[status] ?? status;
};

export const handlerStatusEffectDialogs = (
  battleManager,
  statusEffectResult
) => {
  battleManager.openDialogBox(
    DIALOGS_DATABASE.BATTLE_DIALOGS.statusChanged(
      statusEffectResult.pokemon.name,
      statusEffectResult.pokemon.trainerId,
      getStatusLabel(statusEffectResult.status)
    )
  );
  console.log(
    DIALOGS_DATABASE.BATTLE_DIALOGS.statusChanged(
      statusEffectResult.pokemon.name,
      statusEffectResult.pokemon.trainerId,
      getStatusLabel(statusEffectResult.status)
    )
  );
};
