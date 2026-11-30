export class ParalysisAnimation {
  constructor(game, viewers, turnAction) {
    this.game = game;
    this.viewers = viewers;
    this.turnAction = turnAction;

    this.isFinished = false;

    this.currentFrame = 0;
    this.animationDuration = 52;

    // Pokémon affecté par la paralysie
    if (viewers.front.slot.content === turnAction.pokemon) {
      this.pokemonViewer = viewers.front;
    } else {
      this.pokemonViewer = viewers.back;
    }

    this.pokemon = this.pokemonViewer.sprite;

    // Position initiale du Pokémon
    this.originalPosition = {
      x: this.pokemon.position.x,
      y: this.pokemon.position.y,
    };

    // Étincelles électriques
    this.sparkCount = 18;

    this.sparks = Array.from({ length: this.sparkCount }, (_, index) => ({
      angle: (Math.PI * 2 * index) / this.sparkCount,
      distance: 18 + (index % 5) * 7,
      speed: 0.8 + (index % 4) * 0.25,
      size: 2 + (index % 3),
      phase: index * 1.7,
    }));
  }

  update(context) {
    if (this.isFinished) return;

    this.currentFrame++;

    this.updatePokemonShake();

    this.draw(context);

    if (this.currentFrame >= this.animationDuration) {
      this.finish();
    }
  }

  updatePokemonShake() {
    const frame = this.currentFrame;

    // Secousses plus fortes au moment des décharges
    const intensity = this.getShakeIntensity();

    const offsetX = Math.sin(frame * 2.4) * intensity;
    const offsetY = Math.cos(frame * 3.1) * intensity * 0.55;

    this.pokemon.position.x = this.originalPosition.x + offsetX;
    this.pokemon.position.y = this.originalPosition.y + offsetY;
  }

  getShakeIntensity() {
    const frame = this.currentFrame;

    if (frame < 7) return 0;
    if (frame < 18) return 2.5;
    if (frame < 35) return 4;
    if (frame < 44) return 2;

    return 0;
  }

  draw(context) {
    const progress = this.currentFrame / this.animationDuration;

    const center = this.getPokemonCenter();

    context.save();

    context.globalCompositeOperation = "lighter";

    this.drawElectricFlash(context, center, progress);
    this.drawElectricAura(context, center, progress);
    this.drawLightningArcs(context, center, progress);
    this.drawElectricSparks(context, center, progress);

    context.restore();
  }

  getPokemonCenter() {
    return {
      x:
        this.pokemon.position.x +
        (this.pokemon.frameWidth * this.pokemon.scale) / 2,
      y:
        this.pokemon.position.y +
        (this.pokemon.frameHeight * this.pokemon.scale) / 2,
    };
  }

  drawElectricFlash(context, center, progress) {
    if (this.currentFrame > 12) return;

    const flashProgress = this.currentFrame / 12;
    const opacity = (1 - flashProgress) * 0.65;

    const radius = 35 + flashProgress * 15;

    const gradient = context.createRadialGradient(
      center.x,
      center.y,
      2,
      center.x,
      center.y,
      radius
    );

    gradient.addColorStop(0, `rgba(255,255,220,${opacity})`);
    gradient.addColorStop(0.45, `rgba(255,230,60,${opacity * 0.65})`);
    gradient.addColorStop(1, "rgba(255,210,0,0)");

    context.fillStyle = gradient;
    context.beginPath();
    context.arc(center.x, center.y, radius, 0, Math.PI * 2);
    context.fill();
  }

  drawElectricAura(context, center, progress) {
    if (this.currentFrame < 7 || this.currentFrame > 45) return;

    const fadeIn = Math.min((this.currentFrame - 7) / 5, 1);
    const fadeOut = Math.min((52 - this.currentFrame) / 7, 1);

    const opacity = Math.max(0, fadeIn * fadeOut * 0.3);

    const pulse = Math.sin(this.currentFrame * 0.65) * 5;

    const radiusX = 29 + pulse;
    const radiusY = 43 + pulse;

    context.strokeStyle = `rgba(255,225,65,${opacity})`;
    context.lineWidth = 3;

    context.beginPath();
    context.ellipse(center.x, center.y, radiusX, radiusY, 0, 0, Math.PI * 2);
    context.stroke();
  }

  drawLightningArcs(context, center, progress) {
    if (this.currentFrame < 7 || this.currentFrame > 46) return;

    const fadeIn = Math.min((this.currentFrame - 7) / 4, 1);
    const fadeOut = Math.min((47 - this.currentFrame) / 5, 1);

    const opacity = Math.max(0, fadeIn * fadeOut);

    // Plusieurs décharges apparaissent successivement
    const arcCount = this.currentFrame < 18 ? 2 : 4;

    for (let i = 0; i < arcCount; i++) {
      const phase = this.currentFrame * 0.9 + i * 2.1;

      const angle = phase % (Math.PI * 2);

      const startX = center.x + Math.cos(angle) * 22;
      const startY = center.y + Math.sin(angle) * 31;

      const endAngle = angle + 0.8 + Math.sin(phase) * 0.5;

      const endX = center.x + Math.cos(endAngle) * 42;
      const endY = center.y + Math.sin(endAngle) * 49;

      this.drawLightning(context, startX, startY, endX, endY, opacity, phase);
    }
  }

  drawLightning(context, startX, startY, endX, endY, opacity, phase) {
    const segments = 5;

    const dx = (endX - startX) / segments;
    const dy = (endY - startY) / segments;

    context.beginPath();
    context.moveTo(startX, startY);

    for (let i = 1; i < segments; i++) {
      const variation = Math.sin(phase + i * 2.4) * 9;

      context.lineTo(
        startX + dx * i + variation,
        startY + dy * i + Math.cos(phase + i) * 7
      );
    }

    context.lineTo(endX, endY);

    // Halo lumineux
    context.strokeStyle = `rgba(255,195,0,${opacity * 0.45})`;
    context.lineWidth = 6;
    context.stroke();

    // Éclair principal
    context.strokeStyle = `rgba(255,240,110,${opacity})`;
    context.lineWidth = 2.5;
    context.stroke();

    // Cœur blanc de l'éclair
    context.strokeStyle = `rgba(255,255,235,${opacity * 0.9})`;
    context.lineWidth = 1;
    context.stroke();
  }

  drawElectricSparks(context, center, progress) {
    if (this.currentFrame < 10) return;

    const fadeOut = Math.min((52 - this.currentFrame) / 10, 1);

    for (const spark of this.sparks) {
      const angle =
        spark.angle + Math.sin(this.currentFrame * 0.15 + spark.phase) * 0.4;

      const distance =
        spark.distance +
        Math.sin(this.currentFrame * spark.speed + spark.phase) * 8;

      const x = center.x + Math.cos(angle) * distance;
      const y = center.y + Math.sin(angle) * distance * 1.2;

      const opacity = Math.max(
        0,
        fadeOut *
          (0.55 + Math.sin(this.currentFrame * 0.5 + spark.phase) * 0.35)
      );

      context.fillStyle = `rgba(255,235,90,${opacity})`;

      context.beginPath();
      context.arc(x, y, spark.size, 0, Math.PI * 2);
      context.fill();

      // Petite traînée lumineuse
      context.strokeStyle = `rgba(255,255,210,${opacity * 0.8})`;
      context.lineWidth = 1.5;

      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x - Math.cos(angle) * 5, y - Math.sin(angle) * 5);
      context.stroke();
    }
  }

  finish() {
    // Restauration de la position initiale
    this.pokemon.position.x = this.originalPosition.x;
    this.pokemon.position.y = this.originalPosition.y;

    this.isFinished = true;
  }
}
