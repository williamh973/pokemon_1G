import { modifyStatStage } from "./modifyStatStage.gameplay.js";

export const handlerStatStagesEffect = (effect, action, sequence) => {
  const target = action.move.effect.selfTarget ? action.pokemon : action.target;
  const stats = effect.stats ?? [effect.stat];
  const results = stats.map((stat) =>
    modifyStatStage(target, stat, effect.amount)
  );

  sequence.startPokemonActionEffectSequence(
    action,
    "STAT_STAGE",
    stats ? stats[0] : effect.stat
  );

  return effect.stats ? results : results[0];
};
