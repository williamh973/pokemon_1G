import { HYPNOSIS_ANIMATION } from "../../../../render/config/battle/pokemon/moves/hypnosisAnimation.config.js";
import { createImg } from "../../../../shareds/utils/assets/assets.utils.js";
import { SpriteViewer } from "../../../SpriteViewer/SpriteViewer.model.js";

export class HypnosisAnimation {
  constructor(game, viewers, turnAction) {
    this.game = game;
    this.viewers = viewers;
    this.turnAction = turnAction;

    this.state = "BEAM";
    this.isFinished = false;

    this.pokemon = turnAction.pokemon;
    this.target = turnAction.target;

    if (viewers.front.slot.content === this.pokemon) {
      this.pokemonViewer = viewers.front;
      this.targetViewer = viewers.back;
      this.key = "front";
    } else {
      this.pokemonViewer = viewers.back;
      this.targetViewer = viewers.front;
      this.key = "back";
    }

    this.timer = 0;
    this.duration = 45;

    this.initialBattleBackground =
      this.game.battleManager.battleRenderer.battleBackgroundImage;

    this.beams = [];
    this.sleepSymbols = [];

    this.changeBattleBackImage();
    this.createBeams();
  }

  changeBattleBackImage() {
    this.game.battleManager.battleRenderer.setBattleBackgroundFromMoveAnimation(
      createImg(
        "game/assets/images/pokemons/moves/hypnosis/hypnosisBackground.png"
      )
    );
  }

  getTargetCenter() {
    const sprite = this.targetViewer.sprite;

    return {
      x: sprite.position.x + (sprite.frameWidth * sprite.scale) / 2,
      y: sprite.position.y + (sprite.frameHeight * sprite.scale) / 2,
    };
  }

  getBeamStartPosition() {
    const sprite = this.pokemonViewer.sprite;

    const centerX = sprite.position.x + (sprite.frameWidth * sprite.scale) / 2;

    const centerY = sprite.position.y + (sprite.frameHeight * sprite.scale) / 2;

    return {
      x: this.key === "front" ? centerX : centerX,
      y: centerY,
    };
  }

  createBeams() {
    const beamCount = 8;

    for (let i = 0; i < beamCount; i++) {
      const viewer = new SpriteViewer(
        this.game,
        {
          ...HYPNOSIS_ANIMATION,
          loop: true,
        },
        this.targetViewer.slot
      );

      viewer.sprite.flipX = this.key === "front";
      viewer.sprite.flipY = this.key === "front";
      viewer.isOpen = true;

      this.beams.push({
        viewer,
        progress: 0,
        delay: i * 7,
        amplitude: 5 + Math.random() * 5,
        frequency: 2 + Math.random() * 2,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  update(context) {
    if (this.isFinished) return;

    switch (this.state) {
      case "BEAM":
        this.updateBeam(context);
        break;

      case "FALLING_ASLEEP":
        this.updateFallingAsleep(context);
        break;
    }
  }

  updateBeam(context) {
    this.timer++;

    const start = this.getBeamStartPosition();
    const target = this.getTargetCenter();

    let finishedBeams = 0;

    for (const beam of this.beams) {
      if (this.timer < beam.delay) continue;

      const elapsed = this.timer - beam.delay;
      beam.progress = Math.min(elapsed / this.duration, 1);

      const progress = beam.progress;
      const easedProgress = progress * progress * (3 - 2 * progress);

      const oscillation =
        Math.sin(progress * Math.PI * beam.frequency + beam.phase) *
        beam.amplitude *
        (1 - progress);

      const x = start.x + (target.x - start.x) * easedProgress;

      const y = start.y + (target.y - start.y) * easedProgress + oscillation;

      beam.viewer.sprite.position.x = x;
      beam.viewer.sprite.position.y = y;

      beam.viewer.sprite.rotation =
        Math.sin(progress * Math.PI * 3 + beam.phase) * 0.12;

      beam.viewer.update(context);

      if (progress >= 1) {
        finishedBeams++;
      }
    }

    if (finishedBeams === this.beams.length) {
      this.endBeams();
    }
  }

  endBeams() {
    for (const beam of this.beams) {
      beam.viewer.isOpen = false;
    }

    this.state = "FALLING_ASLEEP";
    this.startAsleep();
  }

  startAsleep() {
    this.sleepTimer = 0;
    this.sleepDuration = 75;

    this.imageZ = createImg(
      "game/assets/images/pokemons/moves/hypnosis/hypnosisZ.png"
    );

    const center = this.getTargetCenter();

    this.sleepSymbols = [
      {
        offsetX: -12,
        offsetY: -10,
        speed: 0.8,
        scale: 0.75,
        delay: 0,
      },
      {
        offsetX: 8,
        offsetY: -22,
        speed: 1.1,
        scale: 1,
        delay: 12,
      },
      {
        offsetX: 22,
        offsetY: -8,
        speed: 0.9,
        scale: 0.65,
        delay: 24,
      },
    ].map((symbol) => ({
      ...symbol,
      x: center.x + symbol.offsetX,
      initialY: center.y + symbol.offsetY,
    }));
  }

  updateFallingAsleep(context) {
    this.sleepTimer++;

    const center = this.getTargetCenter();

    for (const symbol of this.sleepSymbols) {
      const elapsed = this.sleepTimer - symbol.delay;

      if (elapsed < 0 || elapsed > 55) continue;

      const progress = elapsed / 55;

      const rise = elapsed * symbol.speed;
      const drift = Math.sin(elapsed * 0.08) * 4;

      const alpha = Math.min(elapsed / 8, 1, (1 - progress) * 1.5);

      const x = center.x + symbol.offsetX + drift;
      const y = symbol.initialY - rise;

      const size = 18 * symbol.scale;

      context.save();
      context.globalAlpha = Math.max(0, alpha);

      context.drawImage(this.imageZ, x - size / 2, y - size / 2, size, size);

      context.restore();
    }

    if (this.sleepTimer >= this.sleepDuration) {
      this.onFinished();
    }
  }

  onFinished() {
    for (const beam of this.beams) {
      beam.viewer.isOpen = false;
    }

    this.game.battleManager.battleRenderer.setBattleBackImg();

    this.isFinished = true;
  }
}
