import { BurnAnimation } from "../../../../../models/pokemon/sprite/effect/status/BurnAnimation/BurnAnimation.model.js";
import { FreezeAnimation } from "../../../../../models/pokemon/sprite/effect/status/FreezeAnimation/FreezeAnimation.model.js";
import { ParalysisAnimation } from "../../../../../models/pokemon/sprite/effect/status/ParalysisAnimation/ParalysisAnimation.model.js";
import { PoisonAnimation } from "../../../../../models/pokemon/sprite/effect/status/PoisonAnimation/PoisonAnimation.model.js";
import { SleepAnimation } from "../../../../../models/pokemon/sprite/effect/status/SleepAnimation/SleepAnimation.model.js";

export const STATUS_ANIMATIONS_DATABASE = {
  BURN: BurnAnimation,
  POISON: PoisonAnimation,
  PARALYSIS: ParalysisAnimation,
  SLEEP: SleepAnimation,
  FREEZE: FreezeAnimation,
};
