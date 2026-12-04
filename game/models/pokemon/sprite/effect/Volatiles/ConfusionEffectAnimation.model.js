export class ConfusionEffectAnimation {
  constructor(game, viewers, turnAction) {
    this.game = game;
    this.viewers = viewers;
    this.turnAction = turnAction;

    // Le Pokémon concerné par la confusion.
    if (viewers.front.slot.content === turnAction.pokemon) {
      this.pokemonViewer = viewers.front;
    } else {
      this.pokemonViewer = viewers.back;
    }

    this.pokemon = this.pokemonViewer.sprite;

    // Sauvegarde de l'état initial du sprite.
    this.originalPosition = {
      x: this.pokemon.position.x,
      y: this.pokemon.position.y,
    };

    this.originalRotation = this.pokemon.rotation;

    this.frame = 0;
    this.duration = 42;
    this.isFinished = false;

    this.center = { x: 0, y: 0 };

    this.stars = [];
    this.particles = [];
    this.spirals = [];

    this.shakeOffset = 0;
    this.rotationOffset = 0;

    this.createStars();
    this.createSpirals();
    this.createParticles();
  }

  update(context) {
    if (this.isFinished) return;

    this.frame++;

    this.updateCenter();
    this.updateMovement();
    this.updateStars();
    this.updateSpirals();
    this.updateParticles();

    this.draw(context);

    if (this.frame >= this.duration) {
      this.restorePokemon();
      this.isFinished = true;
    }
  }

  updateCenter() {
    this.center = {
      x: this.pokemon.position.x + this.pokemon.frameWidth / 2,
      y: this.pokemon.position.y + this.pokemon.frameHeight / 2,
    };
  }

  clamp(value) {
    return Math.max(0, Math.min(1, value));
  }

  easeOut(value) {
    return 1 - Math.pow(1 - value, 3);
  }

  random(min, max) {
    return min + Math.random() * (max - min);
  }

  createStars() {
    for (let i = 0; i < 4; i++) {
      this.stars.push({
        angle: (Math.PI * 2 * i) / 4,
        radius: this.random(20, 28),
        speed: this.random(0.09, 0.14),
        size: this.random(5, 8),
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: this.random(-0.12, 0.12),
        alpha: 0,
      });
    }
  }

  createSpirals() {
    for (let i = 0; i < 3; i++) {
      this.spirals.push({
        angle: (Math.PI * 2 * i) / 3,
        radius: this.random(13, 20),
        speed: this.random(0.07, 0.11),
        size: this.random(5, 8),
        alpha: 0,
      });
    }
  }

  createParticles() {
    for (let i = 0; i < 12; i++) {
      this.particles.push({
        angle: Math.random() * Math.PI * 2,
        radius: this.random(12, 32),
        speed: this.random(0.04, 0.09),
        size: this.random(1, 2.5),
        alpha: 1,
        life: this.random(20, 40),
      });
    }
  }

  updateMovement() {
    const progress = this.clamp(this.frame / this.duration);

    // Vacillement progressif du Pokémon.
    const intensity = Math.sin(progress * Math.PI);

    this.shakeOffset = Math.sin(this.frame * 0.8) * 2.5 * intensity;

    this.rotationOffset = Math.sin(this.frame * 0.55) * 0.045 * intensity;

    this.pokemon.position.x = this.originalPosition.x + this.shakeOffset;

    this.pokemon.rotation = this.originalRotation + this.rotationOffset;
  }

  updateStars() {
    const fadeIn = this.easeOut(this.clamp(this.frame / 8));

    const fadeOut = 1 - this.easeOut(this.clamp((this.frame - 120) / 12));

    this.stars.forEach((star) => {
      star.angle += star.speed;
      star.rotation += star.rotationSpeed;
      star.alpha = fadeIn * fadeOut;
    });
  }

  updateSpirals() {
    const fadeIn = this.clamp(this.frame / 10);
    const fadeOut = 1 - this.clamp((this.frame - 120) / 13);

    this.spirals.forEach((spiral) => {
      spiral.angle += spiral.speed;
      spiral.alpha = fadeIn * fadeOut;
    });
  }

  updateParticles() {
    this.particles.forEach((particle) => {
      particle.angle += particle.speed;
      particle.life--;

      particle.alpha = this.clamp(particle.life / 12);
    });

    this.particles = this.particles.filter((particle) => particle.life > 0);
  }

  draw(context) {
    this.drawStars(context);
    this.drawSpirals(context);
    this.drawParticles(context);
  }

  drawStars(context) {
    context.save();

    this.stars.forEach((star) => {
      const x = this.center.x + Math.cos(star.angle) * star.radius;

      const y = this.center.y - 20 + Math.sin(star.angle) * star.radius * 0.55;

      context.save();

      context.translate(x, y);
      context.rotate(star.rotation);

      context.globalAlpha = star.alpha;
      context.fillStyle = "#ffe66d";
      context.strokeStyle = "#fff8c4";
      context.lineWidth = 1;

      this.drawStarShape(context, 0, 0, star.size, star.size * 0.45);

      context.fill();
      context.stroke();

      context.restore();
    });

    context.restore();
  }

  drawStarShape(context, x, y, outerRadius, innerRadius) {
    context.beginPath();

    for (let i = 0; i < 10; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;

      const angle = -Math.PI / 2 + (Math.PI * 2 * i) / 10;

      const pointX = x + Math.cos(angle) * radius;
      const pointY = y + Math.sin(angle) * radius;

      if (i === 0) {
        context.moveTo(pointX, pointY);
      } else {
        context.lineTo(pointX, pointY);
      }
    }

    context.closePath();
  }

  drawSpirals(context) {
    context.save();

    this.spirals.forEach((spiral) => {
      const x = this.center.x + Math.cos(spiral.angle) * spiral.radius;

      const y =
        this.center.y - 12 + Math.sin(spiral.angle) * spiral.radius * 0.5;

      context.save();

      context.translate(x, y);
      context.rotate(spiral.angle);

      context.globalAlpha = spiral.alpha * 0.85;
      context.strokeStyle = "#c18aff";
      context.lineWidth = 2;

      context.beginPath();
      context.arc(0, 0, spiral.size, 0.3, Math.PI * 1.65);
      context.stroke();

      context.restore();
    });

    context.restore();
  }

  drawParticles(context) {
    context.save();

    this.particles.forEach((particle) => {
      const x = this.center.x + Math.cos(particle.angle) * particle.radius;

      const y =
        this.center.y + Math.sin(particle.angle) * particle.radius * 0.6;

      context.globalAlpha = particle.alpha * 0.7;
      context.fillStyle = "#d9b8ff";

      context.beginPath();
      context.arc(x, y, particle.size, 0, Math.PI * 2);
      context.fill();
    });

    context.restore();
  }

  restorePokemon() {
    this.pokemon.position.x = this.originalPosition.x;
    this.pokemon.position.y = this.originalPosition.y;
    this.pokemon.rotation = this.originalRotation;
  }
}
