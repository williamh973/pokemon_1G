export class BurnAnimation {
  constructor(game, viewers, turnAction) {
    this.game = game;
    this.viewers = viewers;
    this.turnAction = turnAction;

    this.pokemon = turnAction.pokemon;

    if (viewers.front.slot.content === this.pokemon) {
      this.pokemonViewer = viewers.front;
    } else {
      this.pokemonViewer = viewers.back;
    }

    this.sprite = this.pokemonViewer.sprite;

    this.width = this.sprite.frameWidth * this.sprite.scale;
    this.height = this.sprite.frameHeight * this.sprite.scale;

    this.originX = this.sprite.position.x;
    this.originY = this.sprite.position.y;

    this.timer = 0;
    this.duration = 70;
    this.isFinished = false;

    this.metalProgress = 0;

    this.embers = [];
    this.createEmbers();
  }

  random(min, max) {
    return Math.random() * (max - min) + min;
  }

  createEmbers() {
    for (let i = 0; i < 40; i++) {
      this.embers.push({
        x: this.random(0, this.width),
        y: this.random(0, this.height),

        size: this.random(2, 5),

        speed: this.random(0.4, 1),
        drift: this.random(-0.7, 0.7),

        delay: this.random(0, 20),

        phase: this.random(0, Math.PI * 2),

        color: ["#ffdf76", "#ff9b32", "#ff5a24", "#d83216"][
          Math.floor(Math.random() * 4)
        ],
      });
    }
  }

  update(context) {
    if (this.isFinished) return;

    this.timer++;

    this.updateProgress();

    this.drawBurningPokemon(context);
    this.drawEmbers(context);
    this.drawHeatWaves(context);

    if (this.timer >= this.duration) {
      this.isFinished = true;
    }
  }

  updateProgress() {
    // Apparition rapide de la brûlure.
    if (this.timer <= 50) {
      this.metalProgress = this.timer / 12;
    }

    // Maintien de la coloration.
    else if (this.timer <= 100) {
      this.metalProgress = 1;
    }

    // Disparition progressive.
    else {
      this.metalProgress = Math.max(0, 1 - (this.timer - 35) / 17);
    }
  }

  drawBurningPokemon(context) {
    if (this.metalProgress <= 0) return;

    const image = this.sprite.image;

    if (!image || !image.complete || !image.naturalWidth) return;

    // Léger scintillement de la chaleur.
    const flicker = 1 + Math.sin(this.timer * 0.8) * 0.08;

    context.save();

    context.globalAlpha = this.metalProgress * flicker;

    // Recoloration rouge-orangé du sprite.
    context.filter =
      "sepia(1) saturate(4) hue-rotate(-25deg) brightness(1.15) contrast(1.1)";

    context.drawImage(
      image,
      this.sprite.currentFrame * this.sprite.frameWidth,
      0,
      this.sprite.frameWidth,
      this.sprite.frameHeight,
      this.sprite.position.x,
      this.sprite.position.y,
      this.width,
      this.height
    );

    context.filter = "none";

    context.restore();
  }

  drawEmbers(context) {
    for (const ember of this.embers) {
      if (this.timer < ember.delay) continue;

      const elapsed = this.timer - ember.delay;

      const x =
        this.originX +
        ember.x +
        Math.sin(elapsed * 0.25 + ember.phase) * 5 +
        ember.drift * elapsed;

      const y = this.originY + ember.y - elapsed * ember.speed;

      const alpha = Math.min(this.metalProgress, Math.max(0, 1 - elapsed / 38));

      if (alpha <= 0) continue;

      context.save();

      context.globalAlpha = alpha;
      context.fillStyle = ember.color;
      context.shadowColor = "#ff7028";
      context.shadowBlur = 5;

      context.beginPath();
      context.arc(
        x,
        y,
        ember.size * (0.7 + Math.sin(elapsed * 0.6) * 0.3),
        0,
        Math.PI * 2
      );

      context.fill();
      context.restore();
    }
  }

  drawHeatWaves(context) {
    if (this.timer < 8 || this.timer > 40) return;

    const progress = Math.min((this.timer - 8) / 32, 1);

    context.save();

    context.globalAlpha = this.metalProgress * 0.35;

    context.strokeStyle = "#ff9b32";
    context.lineWidth = 1.5;

    // Ondulations de chaleur autour du sprite.
    for (let i = 0; i < 3; i++) {
      const offset = i * 8;

      context.beginPath();

      for (let y = 0; y <= this.height; y += 5) {
        const x =
          this.originX +
          this.width +
          offset +
          Math.sin(y * 0.12 + this.timer * 0.4 + i) * 3;

        if (y === 0) {
          context.moveTo(x, this.originY + y);
        } else {
          context.lineTo(x, this.originY + y);
        }
      }

      context.stroke();
    }

    context.restore();
  }
}
