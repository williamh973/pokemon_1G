export class FreezeAnimation {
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

    this.center = { x: 0, y: 0 };

    this.updateCenter();

    // Cristaux de glace autour du Pokémon.
    this.crystals = Array.from({ length: 14 }, () => ({
      angle: Math.random() * Math.PI * 2,
      distance: 18 + Math.random() * 25,
      size: 4 + Math.random() * 8,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.06,
      phase: Math.random() * Math.PI * 2,
    }));

    // Flocons qui tourbillonnent autour de la cible.
    this.snowflakes = Array.from({ length: 24 }, () => ({
      angle: Math.random() * Math.PI * 2,
      distance: 12 + Math.random() * 38,
      size: 1 + Math.random() * 2.5,
      speed: 0.4 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2,
      drift: (Math.random() - 0.5) * 0.8,
    }));

    // Petits éclats de glace projetés lors de la congélation.
    this.shards = Array.from({ length: 18 }, () => ({
      angle: Math.random() * Math.PI * 2,
      speed: 1 + Math.random() * 2.5,
      size: 2 + Math.random() * 4,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.15,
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
    this.draw(context);

    if (this.frame >= this.animationDuration) {
      this.isFinished = true;
    }
  }

  draw(context) {
    const progress = this.frame / this.animationDuration;

    context.save();

    this.drawInitialFrost(context, progress);
    this.drawFrozenSprite(context, progress);
    this.drawIceAura(context, progress);
    this.drawIceCrystals(context, progress);
    this.drawSnowflakes(context, progress);
    this.drawIceShards(context, progress);

    context.restore();
  }

  // --------------------------------------------------
  // 1. Explosion initiale de froid
  // --------------------------------------------------

  drawInitialFrost(context, progress) {
    if (this.frame > 14) return;

    const impactProgress = this.frame / 14;
    const radius = 5 + impactProgress * 38;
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

    gradient.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    gradient.addColorStop(0.35, "rgba(150, 235, 255, 0.8)");
    gradient.addColorStop(0.75, "rgba(70, 180, 240, 0.45)");
    gradient.addColorStop(1, "rgba(70, 180, 240, 0)");

    context.fillStyle = gradient;

    context.beginPath();
    context.arc(this.center.x, this.center.y, radius, 0, Math.PI * 2);
    context.fill();

    // Onde circulaire de congélation.
    context.strokeStyle = "rgba(210, 250, 255, 0.95)";
    context.lineWidth = 2;

    context.beginPath();
    context.arc(this.center.x, this.center.y, radius * 0.85, 0, Math.PI * 2);
    context.stroke();

    context.restore();
  }

  // --------------------------------------------------
  // 2. Apparence glacée temporaire du sprite
  // --------------------------------------------------

  drawFrozenSprite(context, progress) {
    // Le gel commence après l'impact.
    const freezeProgress = Math.min(Math.max((progress - 0.12) / 0.2, 0), 1);

    // Le gel reste visible, puis disparaît progressivement.
    const disappear = progress > 0.82 ? 1 - (progress - 0.82) / 0.18 : 1;

    const opacity = freezeProgress * Math.max(0, disappear);

    if (opacity <= 0) return;

    context.save();

    context.globalAlpha = opacity * 0.8;

    // Redessine le sprite avec une coloration glacée.
    context.filter =
      "brightness(1.2) contrast(1.25) saturate(0.25) sepia(0.5) hue-rotate(165deg)";

    this.pokemon.draw(context);

    context.filter = "none";

    // Reflet froid sur le Pokémon.
    context.globalAlpha = opacity * 0.2;

    const gradient = context.createRadialGradient(
      this.center.x,
      this.center.y,
      2,
      this.center.x,
      this.center.y,
      35
    );

    gradient.addColorStop(0, "rgba(220, 250, 255, 0.8)");
    gradient.addColorStop(0.7, "rgba(100, 210, 255, 0.25)");
    gradient.addColorStop(1, "rgba(100, 210, 255, 0)");

    context.fillStyle = gradient;

    context.beginPath();
    context.ellipse(this.center.x, this.center.y, 27, 22, 0, 0, Math.PI * 2);
    context.fill();

    context.restore();
  }

  // --------------------------------------------------
  // 3. Aura glaciale
  // --------------------------------------------------

  drawIceAura(context, progress) {
    const appear = Math.min(progress * 3, 1);

    const disappear = progress > 0.82 ? 1 - (progress - 0.82) / 0.18 : 1;

    const opacity = Math.max(0, appear * disappear);

    if (opacity <= 0) return;

    const pulse = 1 + Math.sin(this.frame * 0.18) * 0.08;

    context.save();

    context.globalAlpha = opacity * 0.55;

    const gradient = context.createRadialGradient(
      this.center.x,
      this.center.y,
      3,
      this.center.x,
      this.center.y,
      42
    );

    gradient.addColorStop(0, "rgba(210, 250, 255, 0.05)");
    gradient.addColorStop(0.45, "rgba(100, 210, 255, 0.3)");
    gradient.addColorStop(0.8, "rgba(70, 160, 220, 0.25)");
    gradient.addColorStop(1, "rgba(50, 130, 210, 0)");

    context.fillStyle = gradient;

    context.beginPath();
    context.ellipse(
      this.center.x,
      this.center.y,
      40 * pulse,
      27 * pulse,
      0,
      0,
      Math.PI * 2
    );
    context.fill();

    context.restore();
  }

  // --------------------------------------------------
  // 4. Cristaux de glace
  // --------------------------------------------------

  drawIceCrystals(context, progress) {
    const appear = Math.min(Math.max((progress - 0.15) / 0.2, 0), 1);

    const disappear = progress > 0.78 ? 1 - (progress - 0.78) / 0.22 : 1;

    const opacity = Math.max(0, appear * disappear);

    if (opacity <= 0) return;

    context.save();

    this.crystals.forEach((crystal) => {
      crystal.rotation += crystal.rotationSpeed;

      const angle = crystal.angle + this.frame * 0.012;

      const x = this.center.x + Math.cos(angle) * crystal.distance;

      const y = this.center.y + Math.sin(angle) * crystal.distance * 0.55;

      const size =
        crystal.size *
        (0.9 + Math.sin(this.frame * 0.15 + crystal.phase) * 0.12);

      context.save();

      context.globalAlpha = opacity * 0.85;

      context.translate(x, y);
      context.rotate(crystal.rotation);

      this.drawCrystal(context, size);

      context.restore();
    });

    context.restore();
  }

  drawCrystal(context, size) {
    context.beginPath();

    context.moveTo(0, -size);
    context.lineTo(size * 0.45, -size * 0.3);
    context.lineTo(size * 0.65, size * 0.35);
    context.lineTo(0, size);
    context.lineTo(-size * 0.65, size * 0.35);
    context.lineTo(-size * 0.45, -size * 0.3);

    context.closePath();

    context.fillStyle = "rgba(125, 220, 255, 0.75)";
    context.strokeStyle = "rgba(235, 255, 255, 0.95)";
    context.lineWidth = 1.2;

    context.shadowColor = "#8eeaff";
    context.shadowBlur = 7;

    context.fill();
    context.stroke();

    // Facette lumineuse du cristal.
    context.shadowBlur = 0;

    context.beginPath();
    context.moveTo(0, -size);
    context.lineTo(0, size);
    context.lineTo(-size * 0.45, -size * 0.3);
    context.closePath();

    context.fillStyle = "rgba(255, 255, 255, 0.4)";
    context.fill();
  }

  // --------------------------------------------------
  // 5. Flocons tourbillonnants
  // --------------------------------------------------

  drawSnowflakes(context, progress) {
    const appear = Math.min(progress * 3, 1);

    const disappear = progress > 0.82 ? 1 - (progress - 0.82) / 0.18 : 1;

    const opacity = Math.max(0, appear * disappear);

    if (opacity <= 0) return;

    context.save();

    this.snowflakes.forEach((flake) => {
      const angle = flake.angle + this.frame * 0.025;

      const x =
        this.center.x +
        Math.cos(angle) * flake.distance +
        Math.sin(this.frame * 0.08 + flake.phase) * 3;

      const y =
        this.center.y +
        Math.sin(angle) * flake.distance * 0.55 +
        Math.sin(this.frame * 0.1 + flake.phase) * 3;

      const twinkle = 0.5 + Math.sin(this.frame * 0.18 + flake.phase) * 0.4;

      context.globalAlpha = opacity * twinkle;
      context.strokeStyle = "#d9f8ff";
      context.lineWidth = 1;

      this.drawSnowflake(context, x, y, flake.size);
    });

    context.restore();
  }

  drawSnowflake(context, x, y, size) {
    context.save();

    context.translate(x, y);
    context.rotate(this.frame * 0.025);

    context.beginPath();

    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI * 2 * i) / 6;

      const endX = Math.cos(angle) * size;
      const endY = Math.sin(angle) * size;

      context.moveTo(0, 0);
      context.lineTo(endX, endY);

      const branchX = Math.cos(angle + Math.PI / 3) * size * 0.35;
      const branchY = Math.sin(angle + Math.PI / 3) * size * 0.35;

      context.moveTo(endX * 0.65, endY * 0.65);
      context.lineTo(endX * 0.65 - branchX, endY * 0.65 - branchY);

      context.moveTo(endX * 0.65, endY * 0.65);
      context.lineTo(endX * 0.65 + branchX, endY * 0.65 + branchY);
    }

    context.stroke();

    context.restore();
  }

  // --------------------------------------------------
  // 6. Éclats de glace projetés
  // --------------------------------------------------

  drawIceShards(context, progress) {
    if (this.frame > 30) return;

    const appear = Math.min(this.frame / 5, 1);
    const disappear = 1 - this.frame / 30;
    const opacity = Math.max(0, appear * disappear);

    if (opacity <= 0) return;

    context.save();

    this.shards.forEach((shard) => {
      const travel = this.frame * shard.speed;

      const x = this.center.x + Math.cos(shard.angle) * travel;

      const y = this.center.y + Math.sin(shard.angle) * travel * 0.65;

      const size = shard.size * (1 - this.frame / 35);

      context.save();

      context.globalAlpha = opacity;
      context.translate(x, y);

      shard.rotation += shard.rotationSpeed;
      context.rotate(shard.rotation);

      context.fillStyle = "#b8efff";
      context.strokeStyle = "#ffffff";
      context.lineWidth = 0.8;

      context.beginPath();
      context.moveTo(0, -size);
      context.lineTo(size * 0.45, size);
      context.lineTo(-size * 0.45, size);
      context.closePath();

      context.fill();
      context.stroke();

      context.restore();
    });

    context.restore();
  }
}
