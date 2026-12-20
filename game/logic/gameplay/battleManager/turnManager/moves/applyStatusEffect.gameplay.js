import { POKEMON_STATUS } from "../../../pokemon/status/pokemonStatus.state.js";

const filterMoveEffectsContainStatusType = (moveEffects) => {
  return moveEffects?.filter((effect) => {
    return effect.type === "STATUS";
  });
};

const canTargetAlteredStatus = (
  moveEffect,
  moveEffectsContainStatusType,
  target
) => {
  return (
    (moveEffect?.type === "STATUS" ||
      moveEffectsContainStatusType?.length > 0) &&
    target.status === POKEMON_STATUS.NONE
  );
};

const isFallAsleepResultOfMoveEffect = (effectConsequence) => {
  return (
    effectConsequence?.type === "STATUS" &&
    effectConsequence?.status === "SLEEP"
  );
};

export const applyStatusEffect = (
  moveEffect,
  moveEffects,
  target,
  effectConsequence
) => {
  const moveEffectsContainStatusType =
    filterMoveEffectsContainStatusType(moveEffects);

  if (
    canTargetAlteredStatus(moveEffect, moveEffectsContainStatusType, target) ||
    isFallAsleepResultOfMoveEffect(effectConsequence)
  ) {
    const random100 = Math.floor(Math.random() * 100) + 1;
    console.log(`[STATUS] Nombre aléatoire généré : ${random100}`);

    if (moveEffectsContainStatusType) {
      const random3 = Math.floor(Math.random() * 3);
      console.log(`random3 : ${random3}`);
      if (random100 <= moveEffectsContainStatusType[random3].percentage) {
        console.log(
          `[TRI ATTACK] moveEffectsContainStatusType : ${moveEffectsContainStatusType[random3].status} | `
        );
        return {
          isAffected: true,
          status: moveEffectsContainStatusType[random3].status,
          pokemon: target,
        };
      } else return;
    }

    if (random100 > (moveEffect?.percentage ?? effectConsequence?.percentage))
      return;

    return {
      isAffected: true,
      status: moveEffect?.status ?? effectConsequence?.status,
      pokemon: target,
    };
  } else
    return {
      isAffected: false,
      reason: "ALREADY_STATUS",
      pokemon: target,
    };
};
