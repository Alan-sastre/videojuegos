class Level1 extends Phaser.Scene {
  constructor() {
    super({ key: "Level1" });
  }

  preload() {
    // Load Music from components folder
    this.load.audio("bgm", "components/musica1.mp3");
  }

  create() {
    this.assets = new AssetFactory(this);

    // --- MUSIC ---
    // Use AudioManager with "musica1" loaded in preload
    this.audioManager = new AudioManager(this, "bgm", {
      defaultVolume: 0.3, // A bit lower so it's background
      loop: true,
    });

    // Background: Cozy Room with Wallpaper
    // Wall Base Color (Soft Blue)
    let bg = this.add.graphics();
    bg.fillStyle(0xdff9fb, 1);
    bg.fillRect(0, 0, 1000, 380);

    // Wallpaper Pattern (Vertical Stripes)
    bg.lineStyle(2, 0xc7ecee, 0.5);
    for (let i = 0; i < 1000; i += 40) {
      bg.moveTo(i, 0);
      bg.lineTo(i, 380);
    }
    bg.strokePath();

    // Baseboard (Zócalo)
    let baseboard = this.add.graphics();
    baseboard.fillStyle(0xffffff);
    baseboard.fillRect(0, 360, 1000, 20);
    baseboard.lineStyle(2, 0xbdc3c7);
    baseboard.moveTo(0, 360);
    baseboard.lineTo(1000, 360);
    baseboard.strokePath();

    // Floor (Wood texture simulation)
    let floor = this.add.graphics();
    floor.fillStyle(0x8d6e63, 1);
    floor.fillRect(0, 380, 1000, 120);
    // Floor planks
    floor.lineStyle(2, 0x6d4c41, 0.5);
    for (let i = 0; i < 1000; i += 80) {
      floor.moveTo(i, 380);
      floor.lineTo(i - 40, 500); // Perspective lines
    }
    floor.strokePath();

    // --- DECORATIONS (Make it cozy!) ---

    // 1. Window (Night View)
    let windowFrame = this.add.container(200, 150);
    let wBg = this.add.graphics();
    wBg.fillStyle(0x2c3e50); // Night Sky
    wBg.fillRect(-60, -80, 120, 160);
    // Moon
    wBg.fillStyle(0xf1c40f);
    wBg.fillCircle(30, -40, 15);
    // Stars
    wBg.fillStyle(0xffffff);
    wBg.fillCircle(-20, -50, 2);
    wBg.fillCircle(10, -20, 2);
    wBg.fillCircle(-30, 20, 2);
    // Glass Reflection
    wBg.fillStyle(0xffffff, 0.1);
    wBg.beginPath();
    wBg.moveTo(-60, -80);
    wBg.lineTo(-20, -80);
    wBg.lineTo(-60, -40);
    wBg.fillPath();
    // Frame
    wBg.lineStyle(6, 0xffffff);
    wBg.strokeRect(-60, -80, 120, 160);
    wBg.lineStyle(4, 0xffffff);
    wBg.moveTo(0, -80);
    wBg.lineTo(0, 80); // Vertical bar
    wBg.moveTo(-60, 0);
    wBg.lineTo(60, 0); // Horizontal bar

    windowFrame.add(wBg);

    // 2. Rug (Cozy Pattern)
    let rug = this.add.graphics();
    rug.fillStyle(0xe17055); // Terracotta
    rug.fillEllipse(500, 440, 300, 80);
    rug.lineStyle(4, 0xd63031);
    rug.strokeEllipse(500, 440, 290, 70);
    // Pattern
    rug.lineStyle(2, 0xff7675);
    for (let i = 360; i < 640; i += 20) {
      rug.moveTo(i, 420);
      rug.lineTo(i, 460);
    }
    rug.strokePath();

    // 3. Potted Plant (Nature)
    let plant = this.add.container(850, 380);
    let pot = this.add.graphics();
    // Pot
    pot.fillStyle(0xe67e22);
    // Draw Trapezoid manually (Top W: 60, Bottom W: 40, Height: 40)
    pot.beginPath();
    pot.moveTo(-30, 0); // Top Left
    pot.lineTo(30, 0); // Top Right
    pot.lineTo(20, 40); // Bottom Right
    pot.lineTo(-20, 40); // Bottom Left
    pot.closePath();
    pot.fillPath();

    // Leaves
    pot.fillStyle(0x27ae60);
    pot.fillCircle(0, -10, 20);
    pot.fillCircle(-20, 10, 20);
    pot.fillCircle(20, 10, 20);
    pot.fillCircle(0, -30, 15);

    plant.add(pot);

    // Plant Idle Animation
    this.tweens.add({
      targets: plant,
      scaleY: 1.05,
      duration: 2000,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });

    // 4. Gamer Poster
    let poster = this.add.container(800, 150);
    let pGfx = this.add.graphics();
    pGfx.fillStyle(0x000000);
    pGfx.fillRect(-40, -50, 80, 100);
    pGfx.lineStyle(2, 0xffffff);
    pGfx.strokeRect(-40, -50, 80, 100);
    // Space Invader pixel art (simple)
    pGfx.fillStyle(0x00ff00);
    pGfx.fillRect(-20, -10, 40, 10);
    pGfx.fillRect(-10, -20, 20, 10);
    pGfx.fillRect(-30, 0, 10, 10);
    pGfx.fillRect(20, 0, 10, 10);

    poster.add(pGfx);
    poster.rotation = 0.1; // Slightly tilted for realism

    // Title removed

    // --- THE SETUP ---

    // TV (Using AssetFactory) - Scaled for 1000x500
    this.tv = this.assets.createTV(500, 200);
    this.tv.setScale(0.7);
    this.tvScreen = this.tv.list[2]; // Accessing the screen rect directly for updates

    // --- TV INTERACTION (Fun Click) ---
    this.tv.setInteractive(
      new Phaser.Geom.Rectangle(-150, -100, 300, 200),
      Phaser.Geom.Rectangle.Contains,
    );

    this.tv.on("pointerdown", () => {
      // Shake effect
      this.tweens.add({
        targets: this.tv,
        x: "+=5",
        duration: 50,
        yoyo: true,
        repeat: 3,
      });

      // If level not won yet, show static/noise
      if (
        !this.connected.power ||
        !this.connected.hdmi ||
        !this.connected.cartridge
      ) {
        // Flash Screen
        let originalColor = this.tvScreen.fillColor;

        // Random "Channel" Colors (Static Noise effect)
        this.tvScreen.fillColor = 0xffffff; // Flash white

        this.time.delayedCall(100, () => {
          this.tvScreen.fillColor = 0xbdc3c7; // Grey Static
        });

        this.time.delayedCall(200, () => {
          this.tvScreen.fillColor = 0x7f8c8d; // Darker Static
        });

        this.time.delayedCall(300, () => {
          // Show a random emoji face for a moment?
          // Or just turn off
          this.tvScreen.fillColor = 0x000000; // Off
        });

        // Maybe show a "No Signal" text briefly?
        if (!this.noSignalText) {
          this.noSignalText = this.add
            .text(500, 200, "NO SIGNAL", {
              fontSize: "20px",
              color: "#e74c3c",
              fontFamily: "monospace",
            })
            .setOrigin(0.5)
            .setVisible(false);
        }

        this.noSignalText.setVisible(true);
        this.noSignalText.alpha = 1;
        this.tweens.add({
          targets: this.noSignalText,
          alpha: 0,
          duration: 1000,
          onComplete: () => this.noSignalText.setVisible(false),
        });
      }
    });

    // Console (Using AssetFactory) - Scaled
    this.console = this.assets.createSwitchConsole(500, 380);
    this.console.setScale(0.7);

    // --- DROP ZONES (Invisible but functional) ---

    // 1. Power Outlet (Wall)
    let outlet = this.add.graphics();
    outlet.fillStyle(0xffffff, 1);
    outlet.fillRoundedRect(80, 200, 60, 90, 8);
    outlet.lineStyle(2, 0xbdc3c7);
    outlet.strokeRoundedRect(80, 200, 60, 90, 8);
    outlet.fillStyle(0x333333);
    outlet.fillCircle(110, 230, 6);
    outlet.fillCircle(110, 260, 6);

    let powerZone = this.add
      .zone(110, 245, 100, 100)
      .setRectangleDropZone(100, 100);
    powerZone.id = "power";

    // 2. HDMI Port (Side of TV)
    // Visual indicator arrow
    let hdmiZone = this.add
      .zone(680, 200, 100, 100)
      .setRectangleDropZone(100, 100);
    hdmiZone.id = "hdmi";

    // 3. Cartridge Slot (Top of Console)
    let cartZone = this.add
      .zone(500, 350, 150, 80)
      .setRectangleDropZone(150, 80);
    cartZone.id = "cartridge";

    // --- DRAGGABLES (High Fidelity Assets) ---
    this.items = [];
    this.connected = { power: false, hdmi: false, cartridge: false };

    // Power Cable
    this.createDraggableItem(200, 450, "Power", "power", "ENCHUFE");

    // HDMI Cable
    this.createDraggableItem(800, 450, "HDMI", "hdmi", "CABLE TV");

    // Game Cartridge
    this.createDraggableItem(500, 450, "Cartridge", "cartridge", "JUEGO");

    // Hint System
    this.hintTimer = this.time.delayedCall(2000, () => this.showHint());

    this.handleDrag();
  }

  showHint() {
    if (this.hintHand) {
      this.hintHand.destroy();
      this.hintHand = null;
    }

    // Find first unconnected item to guide
    let targetItem = this.items.find((item) => item.input.enabled);
    if (!targetItem) return;

    let targetZone;
    // Map item IDs to Zone coordinates (hardcoded based on create() logic)
    if (targetItem.id === "power") targetZone = { x: 110, y: 245 };
    else if (targetItem.id === "hdmi") targetZone = { x: 680, y: 200 };
    else if (targetItem.id === "cartridge") targetZone = { x: 500, y: 350 };

    if (!targetZone) return;

    // Hand Cursor Animation
    // Use graphics instead of text emoji for consistency
    this.hintHand = this.add.graphics();
    this.hintHand.fillStyle(0xffffff, 1);
    this.hintHand.lineStyle(2, 0x000000, 1);

    // Simple hand shape
    this.hintHand.beginPath();
    this.hintHand.moveTo(0, 0); // Index tip
    this.hintHand.lineTo(10, 20);
    this.hintHand.lineTo(10, 40);
    this.hintHand.lineTo(-10, 40);
    this.hintHand.lineTo(-10, 20);
    this.hintHand.closePath();
    this.hintHand.fillPath();
    this.hintHand.strokePath();

    this.hintHand.x = targetItem.x;
    this.hintHand.y = targetItem.y;
    this.hintHand.setDepth(100);

    this.tweens.add({
      targets: this.hintHand,
      x: targetZone.x,
      y: targetZone.y,
      alpha: { from: 1, to: 0 },
      duration: 1500,
      ease: "Power2",
      repeat: -1,
      repeatDelay: 500,
      onRepeat: () => {
        if (this.hintHand && targetItem) {
          this.hintHand.x = targetItem.x;
          this.hintHand.y = targetItem.y;
          this.hintHand.alpha = 1;
        }
      },
    });
  }

  createDraggableItem(x, y, type, id, label) {
    let item;

    if (type === "Cartridge") {
      item = this.assets.createCartridge(0, 0, 0xe74c3c); // Mario Red
    } else {
      item = this.assets.createCable(0, 0, type);
    }

    item.setScale(0.7); // Scale down assets
    item.x = x;
    item.y = y;

    item.setSize(100, 100);
    item.setInteractive();
    this.input.setDraggable(item);

    item.id = id;
    item.originalX = x;
    item.originalY = y;

    // Label
    // (Text Removed per request)
    // let text = this.add
    //   .text(0, 60, label, { ... });
    // item.add(text);

    this.items.push(item);
  }

  handleDrag() {
    this.input.on("dragstart", (pointer, gameObject) => {
      if (this.hintHand) {
        this.hintHand.destroy();
        this.hintHand = null;
      }
      if (this.hintTimer) this.hintTimer.remove();
    });

    this.input.on("drag", (pointer, gameObject, dragX, dragY) => {
      gameObject.x = dragX;
      gameObject.y = dragY;
    });

    this.input.on("dragend", (pointer, gameObject, dropped) => {
      if (!dropped) {
        this.tweens.add({
          targets: gameObject,
          x: gameObject.originalX,
          y: gameObject.originalY,
          duration: 300,
          ease: "Back.out",
          onComplete: () => {
            this.time.delayedCall(500, () => this.showHint());
          },
        });
      }
    });

    this.input.on("drop", (pointer, gameObject, dropZone) => {
      if (gameObject.id === dropZone.id) {
        // Success Connection
        gameObject.x = dropZone.x;
        gameObject.y = dropZone.y;
        gameObject.disableInteractive();

        // Visual feedback
        // this.sound.play("click"); // Audio disabled until assets are loaded
        this.createSuccessEffect(dropZone.x, dropZone.y);

        if (gameObject.id === "power") {
          this.connected.power = true;
          // Light up LED on TV
          this.tweens.add({
            targets: this.tv.list[4], // LED is 5th element
            scale: 1.5,
            duration: 200,
            yoyo: true,
          });
        } else if (gameObject.id === "hdmi") {
          this.connected.hdmi = true;
        } else if (gameObject.id === "cartridge") {
          this.connected.cartridge = true;
          // Insert animation
          this.tweens.add({
            targets: gameObject,
            y: gameObject.y + 20,
            alpha: 0,
            duration: 500,
          });
        }

        // Show hint for next item if not won yet
        this.time.delayedCall(1000, () => this.showHint());

        this.checkWinCondition();
      } else {
        // Wrong zone
        this.tweens.add({
          targets: gameObject,
          x: gameObject.originalX,
          y: gameObject.originalY,
          duration: 300,
          ease: "Back.out",
          onComplete: () => {
            this.time.delayedCall(500, () => this.showHint());
          },
        });
      }
    });
  }

  createSuccessEffect(x, y) {
    // Pop animation ring
    let ring = this.add.graphics();
    ring.lineStyle(4, 0x2ecc71);
    ring.strokeCircle(0, 0, 20);
    ring.x = x;
    ring.y = y;

    this.tweens.add({
      targets: ring,
      scale: 3,
      alpha: 0,
      duration: 600,
      onComplete: () => ring.destroy(),
    });

    // Simple particle burst
    for (let i = 0; i < 12; i++) {
      let color = Phaser.Utils.Array.GetRandom([0x2ecc71, 0xf1c40f, 0x3498db]);
      let p = this.add.rectangle(x, y, 8, 8, color);
      let angle = Phaser.Math.DegToRad(Math.random() * 360);
      let speed = Math.random() * 80 + 40;

      this.tweens.add({
        targets: p,
        x: x + Math.cos(angle) * speed,
        y: y + Math.sin(angle) * speed,
        angle: 360,
        scale: 0,
        duration: 800,
        ease: "Power2",
        onComplete: () => p.destroy(),
      });
    }
  }

  createConfetti() {
    if (!this.textures.exists("confetti")) {
      let g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(0xffffff);
      g.fillRect(0, 0, 10, 10);
      g.generateTexture("confetti", 10, 10);
    }

    let particles = this.add.particles("confetti");
    let emitter = particles.createEmitter({
      x: { min: 0, max: 1000 },
      y: -50,
      quantity: 5,
      frequency: 50,
      lifespan: 4000,
      gravityY: 100,
      speedY: { min: 100, max: 300 },
      speedX: { min: -50, max: 50 },
      scale: { start: 1, end: 0.5 },
      rotate: { start: 0, end: 360 },
      tint: [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff],
      on: true,
    });

    // Stop emitting after 3 seconds
    this.time.delayedCall(3000, () => emitter.stop());
  }

  checkWinCondition() {
    if (
      this.connected.power &&
      this.connected.hdmi &&
      this.connected.cartridge
    ) {
      // Turn on TV
      this.tvScreen.fillColor = 0x3498db; // Blue screen

      this.createConfetti();

      this.time.delayedCall(500, () => {
        // Logo text removed
        this.time.delayedCall(2000, () => {
          this.scene.start("Level2");
        });
      });
    }
  }
}
