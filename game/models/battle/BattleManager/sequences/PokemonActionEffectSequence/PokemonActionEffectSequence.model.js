export class PokemonActionEffectSequence {
  constructor(game, viewers, turnAction, AnimationClass) {
    this.game = game;
    this.viewers = viewers;
    this.turnAction = turnAction;
    this.animation = null;
    this.isFinished = false;

    this.animation = new AnimationClass(
      this.game,
      this.viewers,
      this.turnAction
    );
  }

  update(context) {
    if (!this.animation?.isFinished) {
      this.animation?.update(context);
    } else {
      this.animation = null;
      this.isFinished = true;
    }
  }
}
