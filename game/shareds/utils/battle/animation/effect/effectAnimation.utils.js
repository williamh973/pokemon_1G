import { MOVE_ANIMATIONS_DATABASE } from "../../../../pokemon/moves/moveAnimations.database.js";
import { STAT_STAGE_ANIMATIONS_DATABASE } from "../../../../pokemon/sprite/effects/statStages/statStageAnimation.database.js";
import { STATUS_ANIMATIONS_DATABASE } from "../../../../pokemon/sprite/effects/status/statusAnimation.database.js";

export const getBattleEffectAnimationByType = (animationType, animationId) => {
  const databases = {
    MOVE: MOVE_ANIMATIONS_DATABASE,
    STATUS: STATUS_ANIMATIONS_DATABASE,
    STAT_STAGE: STAT_STAGE_ANIMATIONS_DATABASE,
  };

  return databases[animationType]?.[animationId] ?? null;
};
