import { TURN_STATES } from "../states/turnManager.states.js";

export const handleTargetKO = (turnManager, action) => {
  const isSelfDestruct = action.move?.consequence?.type === "SELF_DESTRUCT";
  const hasCrashConsequence = Boolean(action.move?.consequenceFailure);

  const attacker = action.pokemon;
  const target = action.target;

  if (target.stats.hp <= 0) {
    turnManager.koAction = {
      ...action,
      active: attacker,
      fainted: target,
    };
  } else if (
    (isSelfDestruct || hasCrashConsequence) &&
    attacker.stats.hp <= 0
  ) {
    turnManager.koAction = {
      ...action,
      active: target,
      fainted: attacker,
    };
  } else {
    return false;
  }

  turnManager.state = TURN_STATES.DETERMINE_KO;

  console.log(
    `${turnManager.koAction.fainted.name} ${
      turnManager.koAction.fainted.trainerId ? "" : "ennemi "
    }est KO`
  );

  return true;
};
