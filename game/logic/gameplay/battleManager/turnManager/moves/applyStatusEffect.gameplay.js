import { POKEMON_STATUS } from "../../../pokemon/status/pokemonStatus.state.js";

const canTargetAlteredStatus = (moveEffect, target) => {
  return moveEffect?.type === "STATUS" && target.status === POKEMON_STATUS.NONE;
};

const isFallAsleepResultOfMoveEffect = (effectConsequence) => {
  return (
    effectConsequence?.type === "STATUS" &&
    effectConsequence?.status === "SLEEP"
  );
};

export const applyStatusEffect = (moveEffect, target, effectConsequence) => {
  if (
    canTargetAlteredStatus(moveEffect, target) ||
    isFallAsleepResultOfMoveEffect(effectConsequence)
  ) {
    const random100 = Math.floor(Math.random() * 100) + 1;

    if (random100 > (moveEffect?.percentage ?? effectConsequence?.percentage))
      return;

    return {
      isAffected: true,
      status: moveEffect.status ?? effectConsequence.status,
      pokemon: target,
    };
  } else
    return {
      isAffected: false,
      reason: "ALREADY_STATUS",
      pokemon: target,
    };
};
