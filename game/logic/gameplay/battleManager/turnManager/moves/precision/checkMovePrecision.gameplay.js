import { getAccuracyStageMultiplier } from "../../statStages/getAccuracyStageMultiplier.gameplay.js";

const canHitTargetDuringChargedMove = (action) => {
  const { target, move } = action;
  switch (target.chargedMove?.move?.id) {
    case "fly":
      return move.id === "swift";
    case "dig":
      return move.id === "earthquake";
    default:
      return true;
  }
};

export const checkMovePrecision = (action) => {
  if (action.move?.precision === null) return true;

  if (!canHitTargetDuringChargedMove(action)) return false;

  const random100 = Math.floor(Math.random() * 100) + 1;

  const accuracyStage = action.pokemon.statStages.accuracy;
  const dodgeStage = action.target.statStages.dodge;

  const finalStageValue = accuracyStage - dodgeStage;

  const accuracy =
    action.move.precision * getAccuracyStageMultiplier(finalStageValue);

  const isSuccessful = random100 <= accuracy;

  console.log(
    `${action.pokemon.name} utilise ${action.move.name}`,
    `| random: ${random100}`,
    `| précision de base: ${action.move.precision}`,
    `| précision réelle: ${accuracy}`,
    `| résultat: ${isSuccessful ? "RÉUSSI" : "RATÉ"}`
  );

  return isSuccessful;
};
