export class SleepAnimation {
  constructor(game, viewers, turnAction) {
    this.game = game;
    this.viewers = viewers;
    this.turnAction = turnAction;

    this.frame = 0;
    this.animationDuration = 100;
    this.isFinished = false;

    this.affectedPokemon = turnAction.pokemon;

    this.pokemonViewer =
      viewers.front.slot.content === this.affectedPokemon
        ? viewers.front
        : viewers.back;

    this.pokemon = this.pokemonViewer.sprite;

    this.center = {
      x:
        this.pokemon.position.x +
        (this.pokemon.frameWidth * this.pokemon.scale) / 2,
      y:
        this.pokemon.position.y +
        (this.pokemon.frameHeight * this.pokemon.scale) / 2,
    };

    this.stars = Array.from({ length: 16 }, () => ({
      angle: Math.random() * Math.PI * 2,
      distance: 18 + Math.random() * 22,
      size: 1 + Math.random() * 2.5,
      speed: 0.015 + Math.random() * 0.025,
      phase: Math.random() * Math.PI * 2,
    }));

    this.particles = Array.from({ length: 22 }, () => ({
      angle: Math.random() * Math.PI * 2,
      distance: 8 + Math.random() * 30,
      size: 1 + Math.random() * 2,
      speed: 0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
    }));

    this.sleepSymbols = [
      { size: 10, delay: 0, speed: 0.8, offset: -8 },
      { size: 14, delay: 15, speed: 0.65, offset: 2 },
      { size: 18, delay: 30, speed: 0.55, offset: 12 },
      { size: 22, delay: 45, speed: 0.45, offset: 7 },
      { size: 26, delay: 60, speed: 0.35, offset: -3 },
    ];
  }

  update(context) {
    if (this.isFinished) return;

    this.frame++;
    this.updateCenter();
    this.draw(context);

    if (this.frame >= this.animationDuration) {
      this.isFinished = true;
    }
  }

  draw(context) {
    const progress = this.frame / this.animationDuration;

    context.save();

    this.drawDreamAura(context, progress);
    this.drawStars(context, progress);
    this.drawDreamParticles(context, progress);
    this.drawSleepSymbols(context, progress);

    context.restore();
  }

  // --------------------------------------------------
  // 1. Aura onirique
  // --------------------------------------------------

  drawDreamAura(context, progress) {
    const appear = Math.min(progress * 3, 1);

    const disappear = progress > 0.78 ? 1 - (progress - 0.78) / 0.22 : 1;

    const opacity = Math.max(0, appear * disappear);

    if (opacity <= 0) return;

    const pulse = 1 + Math.sin(this.frame * 0.12) * 0.07;

    context.save();
    context.globalAlpha = opacity * 0.65;

    const gradient = context.createRadialGradient(
      this.center.x,
      this.center.y,
      3,
      this.center.x,
      this.center.y,
      40
    );

    gradient.addColorStop(0, "rgba(120, 160, 255, 0.05)");
    gradient.addColorStop(0.5, "rgba(105, 115, 230, 0.3)");
    gradient.addColorStop(0.8, "rgba(125, 90, 205, 0.2)");
    gradient.addColorStop(1, "rgba(70, 90, 180, 0)");

    context.fillStyle = gradient;

    context.beginPath();
    context.ellipse(
      this.center.x,
      this.center.y,
      39 * pulse,
      25 * pulse,
      0,
      0,
      Math.PI * 2
    );
    context.fill();

    context.restore();
  }

  // --------------------------------------------------
  // 2. Étoiles scintillantes en orbite
  // --------------------------------------------------

  drawStars(context, progress) {
    const appear = Math.min(progress * 4, 1);

    const disappear = progress > 0.78 ? 1 - (progress - 0.78) / 0.22 : 1;

    const opacity = Math.max(0, appear * disappear);

    if (opacity <= 0) return;

    context.save();

    this.stars.forEach((star) => {
      const angle = star.angle + this.frame * star.speed;

      const x = this.center.x + Math.cos(angle) * star.distance;

      const y = this.center.y + Math.sin(angle) * star.distance * 0.55;

      const twinkle = 0.45 + Math.sin(this.frame * 0.2 + star.phase) * 0.45;

      const size = star.size * (0.7 + twinkle * 0.5);

      context.globalAlpha = opacity * twinkle;

      context.fillStyle = "#b9d8ff";
      context.shadowColor = "#8b9cff";
      context.shadowBlur = 7;

      this.drawStar(context, x, y, size);

      context.shadowBlur = 0;
    });

    context.restore();
  }

  drawStar(context, x, y, size) {
    context.beginPath();

    context.moveTo(x, y - size);
    context.lineTo(x + size * 0.3, y - size * 0.3);
    context.lineTo(x + size, y);
    context.lineTo(x + size * 0.3, y + size * 0.3);
    context.lineTo(x, y + size);
    context.lineTo(x - size * 0.3, y + size * 0.3);
    context.lineTo(x - size, y);
    context.lineTo(x - size * 0.3, y - size * 0.3);

    context.closePath();
    context.fill();
  }

  // --------------------------------------------------
  // 3. Particules lumineuses flottantes
  // --------------------------------------------------

  drawDreamParticles(context, progress) {
    const appear = Math.min(progress * 3, 1);

    const disappear = progress > 0.8 ? 1 - (progress - 0.8) / 0.2 : 1;

    const opacity = Math.max(0, appear * disappear);

    if (opacity <= 0) return;

    context.save();

    this.particles.forEach((particle) => {
      const travel = (this.frame * particle.speed + particle.distance) % 38;

      const x =
        this.center.x +
        Math.cos(particle.angle) * particle.distance +
        Math.sin(this.frame * 0.08 + particle.phase) * 4;

      const y =
        this.center.y +
        Math.sin(particle.angle) * particle.distance * 0.5 -
        travel;

      const particleOpacity =
        opacity *
        (1 - travel / 38) *
        (0.5 + Math.sin(this.frame * 0.15 + particle.phase) * 0.3);

      context.globalAlpha = Math.max(0, particleOpacity);
      context.fillStyle = "#d5e8ff";

      context.beginPath();
      context.arc(x, y, particle.size, 0, Math.PI * 2);
      context.fill();
    });

    context.restore();
  }

  // --------------------------------------------------
  // 4. Symboles ZZZ qui s'élèvent
  // --------------------------------------------------

  drawSleepSymbols(context, progress) {
    this.sleepSymbols.forEach((symbol) => {
      const elapsed = this.frame - 8 - symbol.delay;

      if (elapsed < 0 || elapsed > 55) return;

      const travelProgress = elapsed / 55;
      const opacity = Math.min(elapsed / 6, 1) * (1 - travelProgress);

      const x = this.center.x + symbol.offset + Math.sin(elapsed * 0.12) * 3;

      const y = this.center.y - 23 - elapsed * symbol.speed;

      const scale = 1 + Math.sin(elapsed * 0.1) * 0.12;

      context.save();

      context.globalAlpha = opacity;

      context.translate(x, y);
      context.scale(scale, scale);

      context.font = `bold ${symbol.size}px Arial`;
      context.textAlign = "center";
      context.textBaseline = "middle";

      context.shadowColor = "#8a9fff";
      context.shadowBlur = 8;

      context.lineWidth = 2;
      context.strokeStyle = "#303b91";
      context.strokeText("Z", 0, 0);

      context.fillStyle = "#c8ddff";
      context.fillText("Z", 0, 0);

      context.restore();
    });
  }

  updateCenter() {
    this.center.x =
      this.pokemon.position.x +
      (this.pokemon.frameWidth * this.pokemon.scale) / 2;

    this.center.y =
      this.pokemon.position.y +
      (this.pokemon.frameHeight * this.pokemon.scale) / 2;
  }
}
