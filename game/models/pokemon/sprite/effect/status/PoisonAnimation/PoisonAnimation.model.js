export class PoisonAnimation {
  constructor(game, viewers, turnAction) {
    this.game = game;
    this.viewers = viewers;
    this.turnAction = turnAction;

    this.frame = 0;
    this.animationDuration = 100;
    this.isFinished = false;

    // Le Pokémon concerné est celui dont le statut est traité.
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

    this.bubbles = Array.from({ length: 18 }, (_, index) => ({
      angle: Math.random() * Math.PI * 2,
      distance: 12 + Math.random() * 22,
      size: 2 + Math.random() * 4,
      speed: 0.6 + Math.random() * 1.2,
      offset: Math.random() * 30,
      wobble: Math.random() * Math.PI * 2,
      opacity: 0.5 + Math.random() * 0.5,
    }));

    this.clouds = Array.from({ length: 9 }, (_, index) => ({
      angle: (Math.PI * 2 * index) / 9,
      distance: 18 + Math.random() * 12,
      size: 7 + Math.random() * 9,
      speed: 0.5 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
    }));

    this.particles = Array.from({ length: 24 }, () => ({
      angle: Math.random() * Math.PI * 2,
      distance: 8 + Math.random() * 30,
      speed: 0.8 + Math.random() * 1.8,
      size: 1 + Math.random() * 2.5,
      opacity: 0.4 + Math.random() * 0.6,
    }));
  }

  update(context) {
    if (this.isFinished) return;

    this.frame++;

    this.draw(context);

    if (this.frame >= this.animationDuration) {
      this.isFinished = true;
    }
  }

  draw(context) {
    const progress = this.frame / this.animationDuration;

    context.save();

    this.drawInitialContamination(context, progress);
    this.drawPoisonAura(context, progress);
    this.drawToxicClouds(context, progress);
    this.drawBubbles(context, progress);
    this.drawToxicParticles(context, progress);

    context.restore();
  }

  // --------------------------------------------------
  // 1. Explosion initiale de contamination
  // --------------------------------------------------

  drawInitialContamination(context, progress) {
    if (this.frame > 13) return;

    const impactProgress = Math.min(this.frame / 13, 1);
    const radius = 5 + impactProgress * 27;
    const opacity = 1 - impactProgress;

    context.save();

    context.globalAlpha = opacity;

    const gradient = context.createRadialGradient(
      this.center.x,
      this.center.y,
      1,
      this.center.x,
      this.center.y,
      radius
    );

    gradient.addColorStop(0, "rgba(220, 100, 255, 0.95)");
    gradient.addColorStop(0.45, "rgba(135, 35, 180, 0.75)");
    gradient.addColorStop(1, "rgba(80, 20, 120, 0)");

    context.fillStyle = gradient;
    context.beginPath();
    context.arc(this.center.x, this.center.y, radius, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = `rgba(210, 130, 255, ${opacity})`;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(this.center.x, this.center.y, radius * 0.8, 0, Math.PI * 2);
    context.stroke();

    context.restore();
  }

  // --------------------------------------------------
  // 2. Aura toxique autour du Pokémon
  // --------------------------------------------------

  drawPoisonAura(context, progress) {
    const appear = Math.min(progress * 4, 1);
    const disappear = progress > 0.78 ? 1 - (progress - 0.78) / 0.22 : 1;

    const opacity = Math.max(0, appear * disappear);

    if (opacity <= 0) return;

    const pulse = 1 + Math.sin(this.frame * 0.25) * 0.08;
    const radiusX = 29 * pulse;
    const radiusY = 19 * pulse;

    context.save();

    context.globalAlpha = opacity * 0.55;

    const gradient = context.createRadialGradient(
      this.center.x,
      this.center.y,
      4,
      this.center.x,
      this.center.y,
      35
    );

    gradient.addColorStop(0, "rgba(175, 65, 220, 0.05)");
    gradient.addColorStop(0.55, "rgba(145, 55, 190, 0.35)");
    gradient.addColorStop(1, "rgba(80, 190, 80, 0)");

    context.fillStyle = gradient;
    context.beginPath();
    context.ellipse(
      this.center.x,
      this.center.y,
      radiusX,
      radiusY,
      0,
      0,
      Math.PI * 2
    );
    context.fill();

    context.restore();
  }

  // --------------------------------------------------
  // 3. Nuages toxiques
  // --------------------------------------------------

  drawToxicClouds(context, progress) {
    const appear = Math.min(progress * 3, 1);
    const disappear = progress > 0.72 ? 1 - (progress - 0.72) / 0.28 : 1;

    const opacity = Math.max(0, appear * disappear);

    if (opacity <= 0) return;

    context.save();

    this.clouds.forEach((cloud) => {
      const angle = cloud.angle + this.frame * 0.025;

      const x = this.center.x + Math.cos(angle) * cloud.distance;

      const y =
        this.center.y +
        Math.sin(angle) * cloud.distance * 0.55 -
        Math.sin(this.frame * 0.08 + cloud.phase) * 5;

      const size =
        cloud.size * (0.8 + Math.sin(this.frame * 0.12 + cloud.phase) * 0.2);

      context.globalAlpha = opacity * 0.32;

      const gradient = context.createRadialGradient(x, y, 1, x, y, size);

      gradient.addColorStop(0, "rgba(175, 80, 210, 0.9)");
      gradient.addColorStop(0.65, "rgba(105, 45, 145, 0.55)");
      gradient.addColorStop(1, "rgba(70, 150, 65, 0)");

      context.fillStyle = gradient;
      context.beginPath();
      context.arc(x, y, size, 0, Math.PI * 2);
      context.fill();
    });

    context.restore();
  }

  // --------------------------------------------------
  // 4. Bulles de poison qui remontent
  // --------------------------------------------------

  drawBubbles(context, progress) {
    const appear = Math.min(progress * 3, 1);
    const disappear = progress > 0.76 ? 1 - (progress - 0.76) / 0.24 : 1;

    const opacity = Math.max(0, appear * disappear);

    if (opacity <= 0) return;

    context.save();

    this.bubbles.forEach((bubble) => {
      const travel = (this.frame * bubble.speed + bubble.offset) % 42;

      const angle =
        bubble.angle + Math.sin(this.frame * 0.08 + bubble.wobble) * 0.15;

      const x =
        this.center.x +
        Math.cos(angle) * bubble.distance +
        Math.sin(this.frame * 0.12 + bubble.wobble) * 4;

      const y =
        this.center.y + Math.sin(angle) * bubble.distance * 0.45 - travel;

      const bubbleOpacity =
        opacity *
        bubble.opacity *
        Math.min(travel / 8, 1) *
        (1 - Math.max(0, travel - 34) / 8);

      if (bubbleOpacity <= 0) return;

      context.globalAlpha = bubbleOpacity;

      context.fillStyle = "rgba(160, 65, 205, 0.45)";
      context.strokeStyle = "rgba(225, 160, 255, 0.9)";
      context.lineWidth = 1;

      context.beginPath();
      context.arc(x, y, bubble.size, 0, Math.PI * 2);
      context.fill();
      context.stroke();

      // Reflet lumineux de la bulle.
      context.fillStyle = "rgba(255, 230, 255, 0.9)";
      context.beginPath();
      context.arc(
        x - bubble.size * 0.3,
        y - bubble.size * 0.3,
        Math.max(0.7, bubble.size * 0.2),
        0,
        Math.PI * 2
      );
      context.fill();
    });

    context.restore();
  }

  // --------------------------------------------------
  // 5. Petites particules toxiques
  // --------------------------------------------------

  drawToxicParticles(context, progress) {
    const appear = Math.min(progress * 4, 1);
    const disappear = progress > 0.78 ? 1 - (progress - 0.78) / 0.22 : 1;

    const opacity = Math.max(0, appear * disappear);

    if (opacity <= 0) return;

    context.save();

    this.particles.forEach((particle) => {
      const angle = particle.angle + this.frame * 0.035 * particle.speed;

      const distance =
        particle.distance + Math.sin(this.frame * 0.1 + particle.angle) * 3;

      const x = this.center.x + Math.cos(angle) * distance;

      const y = this.center.y + Math.sin(angle) * distance * 0.6;

      context.globalAlpha = opacity * particle.opacity;

      context.fillStyle =
        Math.sin(this.frame * 0.15 + particle.angle) > 0
          ? "#b75bd6"
          : "#8bd65e";

      context.beginPath();
      context.arc(x, y, particle.size, 0, Math.PI * 2);
      context.fill();
    });

    context.restore();
  }
}
