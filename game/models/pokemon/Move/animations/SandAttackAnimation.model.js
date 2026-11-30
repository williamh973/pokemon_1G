export class SandAttackAnimation {
  constructor(game, viewers, turnAction) {
    this.game = game;
    this.viewers = viewers;
    this.turnAction = turnAction;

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

    this.attacker = this.pokemonViewer.sprite;
    this.targetSprite = this.targetViewer.sprite;

    this.direction = this.key === "front" ? 1 : -1;

    this.startX = this.attacker.position.x + this.attacker.frameWidth / 2;

    this.startY = this.attacker.position.y + this.attacker.frameHeight * 0.75;

    this.targetX =
      this.targetSprite.position.x + this.targetSprite.frameWidth / 2;

    this.targetY =
      this.targetSprite.position.y + this.targetSprite.frameHeight * 0.7;

    this.distance = this.targetX - this.startX;

    this.timer = 0;
    this.duration = 50;
    this.isFinished = false;

    this.particles = [];
    this.dustClouds = [];
    this.impactRings = [];

    this.createParticles();
  }

  random(min, max) {
    return Math.random() * (max - min) + min;
  }

  createParticles() {
    // Grande rafale de sable.
    for (let i = 0; i < 85; i++) {
      this.particles.push({
        x: this.startX,
        y: this.startY,

        offsetY: this.random(-25, 25),
        size: this.random(4.5, 8.5),

        speed: this.random(0.85, 1.3),
        delay: this.random(4, 11),

        angle: this.random(-0.5, 0.5),
        rotation: this.random(0, Math.PI * 2),
        rotationSpeed: this.random(-0.15, 0.15),

        color: ["#d9ad58", "#e8c77d", "#b98236", "#f0d99c", "#a96e2e"][
          Math.floor(Math.random() * 5)
        ],

        life: 1,
      });
    }

    // Particules plus grosses qui forment les tourbillons.
    for (let i = 0; i < 16; i++) {
      this.dustClouds.push({
        offsetY: this.random(-15, 15),
        sizeX: this.random(9, 20),
        sizeY: this.random(4, 10),
        phase: this.random(0, Math.PI * 2),
        delay: this.random(5, 10),
        life: 1,
      });
    }
  }

  update(context) {
    if (this.isFinished) return;

    this.timer++;

    this.drawSandBurst(context);
    this.drawSandParticles(context);
    this.drawDustClouds(context);
    this.drawImpact(context);
    this.drawDissipation(context);

    if (this.timer >= this.duration) {
      this.isFinished = true;
    }
  }

  drawSandBurst(context) {
    // Impulsion initiale.
    if (this.timer < 5) {
      const progress = this.timer / 5;
      const radius = 5 + progress * 13;

      context.save();
      context.globalAlpha = 1 - progress * 0.35;
      context.fillStyle = "#d9ad58";

      context.beginPath();
      context.ellipse(
        this.startX,
        this.startY,
        radius * 1.5,
        radius * 0.4,
        0,
        0,
        Math.PI * 2
      );
      context.fill();
      context.restore();
      return;
    }

    if (this.timer < 5 || this.timer > 20) return;

    const progress = (this.timer - 5) / 15;

    // Position intermédiaire entre l'attaquant et la cible.
    const x = this.startX + this.distance * progress;
    const y = this.startY + (this.targetY - this.startY) * progress;

    // Direction verticale de la trajectoire.
    const angle = Math.atan2(
      this.targetY - this.startY,
      this.targetX - this.startX
    );

    context.save();
    context.translate(x, y);
    context.rotate(angle);

    const gradient = context.createLinearGradient(-45, 0, 45, 0);
    gradient.addColorStop(0, "rgba(190, 133, 53, 0)");
    gradient.addColorStop(0.3, "rgba(226, 187, 111, 0.7)");
    gradient.addColorStop(0.75, "rgba(239, 211, 151, 0.85)");
    gradient.addColorStop(1, "rgba(190, 133, 53, 0)");

    context.fillStyle = gradient;

    context.beginPath();
    context.ellipse(
      0,
      0,
      45,
      17 + Math.sin(this.timer * 0.8) * 5,
      0,
      0,
      Math.PI * 2
    );
    context.fill();

    // Traînées qui suivent l'orientation du jet.
    for (let i = 0; i < 5; i++) {
      const trailY = -12 + i * 6 + Math.sin(this.timer + i) * 3;

      context.strokeStyle = `rgba(222, 181, 108, ${0.5 - i * 0.06})`;
      context.lineWidth = 2 + i * 0.4;

      context.beginPath();
      context.moveTo(-40 - i * 5, trailY);
      context.lineTo(25, trailY);
      context.stroke();
    }

    context.restore();
  }

  drawSandParticles(context) {
    for (const particle of this.particles) {
      if (this.timer < particle.delay) continue;

      const progress = Math.min((this.timer - particle.delay) / 22, 1);

      const travelProgress = Math.min(progress * particle.speed, 1);

      const x = this.startX + (this.targetX - this.startX) * travelProgress;
      const y =
        this.startY +
        (this.targetY - this.startY) * progress * particle.speed +
        particle.offsetY * Math.sin(progress * Math.PI) +
        Math.sin(this.timer * 0.7 + particle.offsetY) * 4;

      const alpha =
        this.timer < 27 ? 0.95 : Math.max(0, 0.95 - (this.timer - 27) / 13);

      context.save();

      context.globalAlpha = alpha;
      context.translate(x, y);
      context.rotate(particle.rotation + this.timer * particle.rotationSpeed);

      context.fillStyle = particle.color;

      context.fillRect(
        -particle.size / 2,
        -particle.size / 2,
        particle.size,
        particle.size
      );

      context.restore();
    }
  }

  drawDustClouds(context) {
    for (const cloud of this.dustClouds) {
      if (this.timer < cloud.delay) continue;

      const progress = Math.min((this.timer - cloud.delay) / 22, 1);

      const x = this.startX + (this.targetX - this.startX) * progress;

      const y =
        this.startY +
        (this.targetY - this.startY) * progress +
        cloud.offsetY * Math.sin(progress * Math.PI) +
        Math.sin(this.timer * 0.5 + cloud.phase) * 5;

      const alpha =
        this.timer < 26 ? 0.65 : Math.max(0, 0.65 - (this.timer - 26) / 17);

      context.save();

      context.globalAlpha = alpha;
      context.fillStyle = "#c69a55";

      context.beginPath();
      context.ellipse(
        x,
        y,
        cloud.sizeX,
        cloud.sizeY,
        cloud.phase,
        0,
        Math.PI * 2
      );
      context.fill();

      context.restore();
    }
  }

  drawImpact(context) {
    // Phase 3 : explosion autour de la cible.
    if (this.timer < 17 || this.timer > 31) return;

    const progress = (this.timer - 17) / 14;
    const radius = 8 + progress * 43;

    context.save();

    // Plusieurs anneaux de sable.
    for (let i = 0; i < 3; i++) {
      context.globalAlpha = (1 - progress) * 0.75;
      context.strokeStyle = ["#f0d99c", "#d9ad58", "#a96e2e"][i];

      context.lineWidth = 3 - i * 0.5;

      context.beginPath();
      context.ellipse(
        this.targetX,
        this.targetY,
        radius + i * 5,
        radius * 0.48 + i * 3,
        0,
        0,
        Math.PI * 2
      );
      context.stroke();
    }

    // Explosion de poussière.
    context.globalAlpha = (1 - progress) * 0.4;
    context.fillStyle = "#d9ad58";

    context.beginPath();
    context.arc(this.targetX, this.targetY, radius * 0.55, 0, Math.PI * 2);
    context.fill();

    context.restore();
  }

  drawDissipation(context) {
    if (this.timer < 27) return;

    const progress = Math.min((this.timer - 27) / 16, 1);

    // Quelques grains retombent autour de la cible.
    context.save();
    context.globalAlpha = 1 - progress;

    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 * i) / 12;

      const distance = 15 + progress * 35;

      const x = this.targetX + Math.cos(angle) * distance;
      const y = this.targetY + Math.sin(angle) * distance * 0.5 + progress * 8;

      context.fillStyle = i % 2 === 0 ? "#e8c77d" : "#b98236";

      context.beginPath();
      context.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2);
      context.fill();
    }

    context.restore();
  }
}
