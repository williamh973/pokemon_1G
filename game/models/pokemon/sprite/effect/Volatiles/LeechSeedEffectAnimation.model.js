export class LeechSeedEffectAnimation {
  constructor(game, viewers, turnAction) {
    this.game = game;
    this.viewers = viewers;
    this.turnAction = turnAction;

    // Le lanceur est toujours le Pokémon d'origine de Vampigraine.
    if (viewers.front.slot.content === turnAction.pokemon) {
      this.attackerViewer = viewers.front;
      this.targetViewer = viewers.back;
    } else {
      this.attackerViewer = viewers.back;
      this.targetViewer = viewers.front;
    }

    this.attacker = this.attackerViewer.sprite;
    this.target = this.targetViewer.sprite;

    this.frame = 0;
    this.isFinished = false;
    this.duration = 48;

    this.roots = [];
    this.energyParticles = [];
    this.sparkles = [];

    this.rootProgress = 0;
    this.drainProgress = 0;
    this.drainGlow = 0;

    this.createRoots();
    this.createEnergyParticles();
  }

  update(context) {
    if (this.isFinished) return;

    this.frame++;

    this.updateCenters();

    this.updateRoots();
    this.updateEnergyParticles();
    this.updateSparkles();

    this.draw(context);

    if (this.frame >= this.duration) {
      this.isFinished = true;
    }
  }

  updateCenters() {
    this.attackerCenter = {
      x: this.attacker.position.x + this.attacker.frameWidth / 2,
      y: this.attacker.position.y + this.attacker.frameHeight / 2,
    };

    this.targetCenter = {
      x: this.target.position.x + this.target.frameWidth / 2,
      y: this.target.position.y + this.target.frameHeight / 2,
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

  createRoots() {
    for (let i = 0; i < 10; i++) {
      const angle = (Math.PI * 2 * i) / 10;

      this.roots.push({
        angle,
        length: this.random(22, 38),
        width: this.random(2, 3.5),
        curl: this.random(-0.7, 0.7),
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  createEnergyParticles() {
    for (let i = 0; i < 18; i++) {
      this.energyParticles.push({
        progress: Math.random(),
        speed: this.random(0.018, 0.035),
        offset: this.random(-12, 12),
        wobble: Math.random() * Math.PI * 2,
        size: this.random(2, 4),
        alpha: 1,
      });
    }
  }

  updateRoots() {
    // Les racines apparaissent rapidement, puis pulsent.
    this.rootProgress = this.easeOut(this.clamp(this.frame / 10));

    this.roots.forEach((root) => {
      root.phase += 0.09;
    });
  }

  updateEnergyParticles() {
    // Le transfert commence après l'apparition des racines.
    if (this.frame < 9) return;

    this.drainProgress = this.clamp((this.frame - 9) / 39);
    this.drainGlow = Math.sin(this.drainProgress * Math.PI);

    this.energyParticles.forEach((particle) => {
      particle.progress += particle.speed;
      particle.wobble += 0.15;

      if (particle.progress > 1) {
        particle.progress = 0;
        particle.alpha = 1;
      }
    });

    if (this.frame % 5 === 0) {
      this.createSparkle();
    }
  }

  createSparkle() {
    this.sparkles.push({
      x: this.attackerCenter.x + this.random(-8, 8),
      y: this.attackerCenter.y + this.random(-8, 8),
      size: this.random(1.5, 3),
      alpha: 1,
      life: 18,
    });
  }

  updateSparkles() {
    this.sparkles.forEach((sparkle) => {
      sparkle.life--;
      sparkle.alpha = this.clamp(sparkle.life / 18);
      sparkle.y -= 0.35;
    });

    this.sparkles = this.sparkles.filter((sparkle) => sparkle.life > 0);
  }

  draw(context) {
    this.drawRoots(context);
    this.drawEnergyTransfer(context);
    this.drawRecoveryGlow(context);
    this.drawSparkles(context);
  }

  drawRoots(context) {
    context.save();

    this.roots.forEach((root) => {
      const startX = this.targetCenter.x;
      const startY = this.targetCenter.y;

      const pulse = 0.85 + Math.sin(root.phase) * 0.15;
      const length = root.length * this.rootProgress * pulse;

      const endX = startX + Math.cos(root.angle) * length;
      const endY = startY + Math.sin(root.angle) * length * 0.65;

      const controlX =
        startX + Math.cos(root.angle + root.curl) * length * 0.55;

      const controlY = startY + Math.sin(root.angle + root.curl) * length * 0.4;

      context.globalAlpha = this.rootProgress * 0.85;
      context.strokeStyle = "#8ce46a";
      context.lineWidth = root.width;
      context.lineCap = "round";

      context.beginPath();
      context.moveTo(startX, startY);
      context.quadraticCurveTo(controlX, controlY, endX, endY);
      context.stroke();

      // Nervure lumineuse au centre des racines.
      context.globalAlpha *= 0.65;
      context.strokeStyle = "#d5ff9b";
      context.lineWidth = 1;

      context.beginPath();
      context.moveTo(startX, startY);
      context.lineTo(
        startX + (endX - startX) * 0.7,
        startY + (endY - startY) * 0.7
      );
      context.stroke();
    });

    context.restore();
  }

  drawEnergyTransfer(context) {
    if (this.frame < 9) return;

    context.save();

    const startX = this.targetCenter.x;
    const startY = this.targetCenter.y;

    const endX = this.attackerCenter.x;
    const endY = this.attackerCenter.y;

    this.energyParticles.forEach((particle) => {
      const progress = this.easeOut(this.clamp(particle.progress));

      const x =
        startX +
        (endX - startX) * progress -
        Math.sin(progress * Math.PI) * particle.offset;

      const y =
        startY +
        (endY - startY) * progress +
        Math.cos(progress * Math.PI * 2 + particle.wobble) * 5;

      const alpha = Math.min(1, (1 - particle.progress) * 2);

      context.globalAlpha = alpha;
      context.fillStyle = "#d7ff9d";

      context.beginPath();
      context.arc(x, y, particle.size, 0, Math.PI * 2);
      context.fill();

      context.globalAlpha = alpha * 0.3;

      context.beginPath();
      context.arc(x, y, particle.size * 2.5, 0, Math.PI * 2);
      context.fill();
    });

    context.restore();
  }

  drawRecoveryGlow(context) {
    if (this.drainGlow <= 0) return;

    context.save();

    context.globalAlpha = this.drainGlow * 0.45;

    const gradient = context.createRadialGradient(
      this.attackerCenter.x,
      this.attackerCenter.y,
      2,
      this.attackerCenter.x,
      this.attackerCenter.y,
      25
    );

    gradient.addColorStop(0, "#e2ffb5");
    gradient.addColorStop(1, "rgba(100,230,100,0)");

    context.fillStyle = gradient;

    context.beginPath();
    context.arc(
      this.attackerCenter.x,
      this.attackerCenter.y,
      25,
      0,
      Math.PI * 2
    );
    context.fill();

    context.restore();
  }

  drawSparkles(context) {
    context.save();

    this.sparkles.forEach((sparkle) => {
      context.globalAlpha = sparkle.alpha;
      context.fillStyle = "#d7ff9d";

      context.beginPath();
      context.arc(sparkle.x, sparkle.y, sparkle.size, 0, Math.PI * 2);
      context.fill();
    });

    context.restore();
  }
}
