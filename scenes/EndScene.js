class EndScene extends Phaser.Scene {
  constructor() {
    super({ key: "EndScene" });
  }

  create() {
    // Generate Star Texture manually (compatible with older Phaser versions)
    if (!this.textures.exists("star")) {
      let graphics = this.make.graphics({ x: 0, y: 0, add: false });
      graphics.fillStyle(0xf1c40f, 1);

      // Draw Star Path manually
      const points = [
        { x: 10, y: 0 },
        { x: 12, y: 7 },
        { x: 20, y: 7 },
        { x: 14, y: 12 },
        { x: 16, y: 20 },
        { x: 10, y: 15 },
        { x: 4, y: 20 },
        { x: 6, y: 12 },
        { x: 0, y: 7 },
        { x: 8, y: 7 },
      ];

      graphics.beginPath();
      graphics.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        graphics.lineTo(points[i].x, points[i].y);
      }
      graphics.closePath();
      graphics.fillPath();

      graphics.generateTexture("star", 20, 20);
      graphics.destroy();
    }

    // Background
    this.add.rectangle(0, 0, 1000, 500, 0x27ae60).setOrigin(0);

    // Celebration (Graphics)
    // Trophy
    let trophy = this.add.graphics();
    trophy.fillStyle(0xf1c40f, 1);
    // Cup
    trophy.fillCircle(500, 250, 50);
    trophy.fillRect(450, 200, 100, 50);
    // Base
    trophy.fillStyle(0xc0392b, 1);
    trophy.fillRect(460, 310, 80, 20);
    trophy.fillRect(480, 300, 40, 10);
    // Handles
    trophy.lineStyle(8, 0xf1c40f);
    trophy.beginPath();
    trophy.arc(450, 250, 30, Phaser.Math.DegToRad(90), Phaser.Math.DegToRad(270), false);
    trophy.strokePath();
    trophy.beginPath();
    trophy.arc(550, 250, 30, Phaser.Math.DegToRad(270), Phaser.Math.DegToRad(90), false);
    trophy.strokePath();

    // Replay Button
    let replayContainer = this.add.container(500, 420);

    // Shadow
    let shadow = this.add.circle(0, 4, 40, 0x1e8449);
    let bg = this.add.circle(0, 0, 40, 0xffffff);
    
    // Icon
    let icon = this.add.graphics();
    icon.lineStyle(6, 0x000000);
    icon.beginPath();
    icon.arc(0, 0, 20, Phaser.Math.DegToRad(45), Phaser.Math.DegToRad(315), false);
    icon.strokePath();
    icon.fillStyle(0x000000);
    icon.fillTriangle(15, -10, 25, 5, 5, 5); // Arrowhead

    replayContainer.add([shadow, bg, icon]);
    replayContainer.setSize(100, 100);
    replayContainer.setInteractive(
      new Phaser.Geom.Circle(0, 0, 50),
      Phaser.Geom.Circle.Contains,
    );

    replayContainer.on("pointerdown", () => {
      this.tweens.add({
        targets: replayContainer,
        scale: 0.9,
        duration: 100,
        yoyo: true,
        onComplete: () => {
          this.scene.start("Level1");
        },
      });
    });

    // Confetti
    const particles = this.add.particles("star");
    const emitter = particles.createEmitter({
      x: 500,
      y: 250,
      speed: { min: 200, max: 600 },
      angle: { min: 0, max: 360 },
      scale: { start: 1, end: 0 },
      lifespan: 2000,
      gravityY: 200,
      quantity: 4,
      frequency: 100,
      rotate: { min: 0, max: 360 },
    });

    // Initial Burst
    emitter.explode(50, 500, 250);
  }
}
