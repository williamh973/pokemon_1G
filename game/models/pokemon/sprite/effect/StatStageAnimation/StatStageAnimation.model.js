export class StatStageAnimation {
  constructor(game, viewers, turnAction) {
    this.game = game;
    this.viewers = viewers;
    this.turnAction = turnAction;

    this.effect = turnAction.move?.effect ?? turnAction.effect ?? {};

    this.stat = this.effect.stat;
    this.amount = this.effect.amount ?? 1;

    this.isBoosted = this.amount > 0;
    this.direction = this.isBoosted ? -1 : 1;

    this.statColors = {
      attack: "#ff633d",
      defense: "#48a9ff",
      speed: "#ffe45c",
      specialAtt: "#bd78ff",
      specialDef: "#42e6cf",
      accuracy: "#54d9ff",
      dodge: "#80e65c",
    };

    this.color = this.statColors[this.stat] ?? "#ffffff";

    // Détermination du Pokémon affecté
    this.affectedPokemon = this.effect.selfTarget
      ? turnAction.pokemon
      : turnAction.target;

    this.pokemonViewer =
      viewers.front.slot.content === this.affectedPokemon
        ? viewers.front
        : viewers.back;

    this.pokemon = this.pokemonViewer.sprite;

    // Animation
    this.frame = 0;
    this.animationDuration = 70;
    this.isFinished = false;

    this.center = { x: 0, y: 0 };
    this.updateCenter();

    // Particules
    this.particles = Array.from({ length: 28 }, () => ({
      angle: Math.random() * Math.PI * 2,
      distance: 15 + Math.random() * 35,
      speed: 0.7 + Math.random() * 1.5,
      size: 1.5 + Math.random() * 2.5,
      alpha: 0.5 + Math.random() * 0.5,
    }));

    // Flèches
    this.arrows = Array.from({ length: 3 }, (_, index) => ({
      offsetX: (index - 1) * 23,
      offsetY: 0,
      phase: index * 12,
      alpha: 1,
    }));
  }

  updateCenter() {
    this.center.x =
      this.pokemon.position.x +
      (this.pokemon.frameWidth * this.pokemon.scale) / 2;

    this.center.y =
      this.pokemon.position.y +
      (this.pokemon.frameHeight * this.pokemon.scale) / 2;
  }

  update(context) {
    if (this.isFinished) return;

    this.frame++;

    this.updateCenter();
    this.updateParticles();
    this.updateArrows();

    this.draw(context);

    if (this.frame >= this.animationDuration) {
      this.isFinished = true;
    }
  }

  updateParticles() {
    this.particles.forEach((particle) => {
      particle.angle += 0.035 * particle.speed;
      particle.distance += 0.12 * particle.speed;
    });
  }

  updateArrows() {
    this.arrows.forEach((arrow) => {
      const localFrame = this.frame + arrow.phase;

      arrow.offsetY =
        Math.sin(localFrame * 0.18) * 5 +
        this.direction * ((localFrame % 18) * 0.65);

      arrow.alpha = Math.max(0, 1 - Math.max(0, this.frame - 48) / 22);
    });
  }

  draw(context) {
    const progress = this.frame / this.animationDuration;

    const fadeIn = Math.min(this.frame / 10, 1);
    const fadeOut = Math.max(0, 1 - Math.max(0, this.frame - 48) / 22);

    const alpha = fadeIn * fadeOut;

    this.drawInitialFlash(context, alpha);
    this.drawAura(context, alpha, progress);
    this.drawParticles(context, alpha);
    this.drawArrows(context, alpha);
  }

  drawInitialFlash(context, alpha) {
    if (this.frame > 12) return;

    const progress = this.frame / 12;
    const radius = 15 + progress * 45;

    context.save();

    context.globalAlpha = (1 - progress) * 0.75;
    context.strokeStyle = this.color;
    context.lineWidth = 3;

    context.beginPath();
    context.arc(this.center.x, this.center.y, radius, 0, Math.PI * 2);
    context.stroke();

    context.restore();
  }

  drawAura(context, alpha, progress) {
    const pulse = 1 + Math.sin(this.frame * 0.2) * 0.08;
    const radiusX = (30 + progress * 12) * pulse;
    const radiusY = (42 + progress * 8) * pulse;

    context.save();

    context.globalAlpha = alpha * 0.28;

    const gradient = context.createRadialGradient(
      this.center.x,
      this.center.y,
      4,
      this.center.x,
      this.center.y,
      radiusY
    );

    gradient.addColorStop(0, this.color);
    gradient.addColorStop(0.55, this.color);
    gradient.addColorStop(1, "transparent");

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

    // Contour énergétique
    context.globalAlpha = alpha * 0.65;
    context.strokeStyle = this.color;
    context.lineWidth = 1.5;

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
    context.stroke();

    context.restore();
  }

  drawParticles(context, alpha) {
    context.save();

    this.particles.forEach((particle) => {
      const x = this.center.x + Math.cos(particle.angle) * particle.distance;

      const y = this.center.y + Math.sin(particle.angle) * particle.distance;

      context.globalAlpha = alpha * particle.alpha;

      context.fillStyle = this.color;
      context.shadowColor = this.color;
      context.shadowBlur = 8;

      context.beginPath();
      context.arc(x, y, particle.size, 0, Math.PI * 2);
      context.fill();
    });

    context.restore();
  }

  drawArrows(context, alpha) {
    context.save();

    this.arrows.forEach((arrow) => {
      const x = this.center.x + arrow.offsetX;
      const y = this.center.y - 42 + arrow.offsetY;

      context.globalAlpha = alpha * arrow.alpha;

      context.strokeStyle = this.color;
      context.fillStyle = this.color;
      context.lineWidth = 3;
      context.lineCap = "round";
      context.lineJoin = "round";

      context.shadowColor = this.color;
      context.shadowBlur = 9;

      // Tige de la flèche
      context.beginPath();
      context.moveTo(x, y - this.direction * 10);
      context.lineTo(x, y + this.direction * 5);
      context.stroke();

      // Pointe de la flèche
      context.beginPath();
      context.moveTo(x - 6, y + this.direction * 1);
      context.lineTo(x, y + this.direction * 7);
      context.lineTo(x + 6, y + this.direction * 1);
      context.stroke();
    });

    context.restore();
  }
}
