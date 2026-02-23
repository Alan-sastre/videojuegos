class Level3 extends Phaser.Scene {
  constructor() {
    super({ key: "Level3" });
  }

  preload() {
    this.load.audio("bgm", "components/musica1.mp3");
  }

  create() {
    // --- MUSIC ---
    this.audioManager = new AudioManager(this, "bgm", {
      defaultVolume: 0.3,
      loop: true,
    });

    // --- Background (Playful Sky) ---
    // Bright Blue Gradient
    let bg = this.add.graphics();
    bg.fillGradientStyle(0x87ceeb, 0x87ceeb, 0xebf5fb, 0xebf5fb, 1);
    bg.fillRect(0, 0, 1000, 500);

    // Floating Clouds
    this.clouds = this.add.group();
    for (let i = 0; i < 5; i++) {
      let cloud = this.add.graphics();
      cloud.fillStyle(0xffffff, 0.8);
      cloud.fillCircle(0, 0, 30);
      cloud.fillCircle(25, -10, 35);
      cloud.fillCircle(50, 0, 30);
      cloud.x = Phaser.Math.Between(50, 950);
      cloud.y = Phaser.Math.Between(50, 200);
      cloud.speed = Phaser.Math.FloatBetween(0.2, 0.5);
      this.clouds.add(cloud);
    }

    this.events.on("update", () => {
      this.clouds.children.iterate((cloud) => {
        cloud.x += cloud.speed;
        if (cloud.x > 1050) cloud.x = -100;
      });
    });

    // --- Main Platform (Colorful Island) ---
    let platX = this.offsetX - 25;
    let platY = this.offsetY - 25;
    let platW = this.cols * this.gridSize + 50;
    let platH = this.rows * this.gridSize + 50;

    let platform = this.add.graphics();

    // Shadow (Soft)
    platform.fillStyle(0x000000, 0.1);
    platform.fillRoundedRect(platX + 10, platY + 10, platW, platH, 25);

    // Base (Bright Green Grass)
    platform.fillStyle(0x7bed9f); // Soft Green
    platform.fillRoundedRect(platX, platY, platW, platH, 25);

    // Border (White/Cream)
    platform.lineStyle(6, 0xffffff);
    platform.strokeRoundedRect(platX, platY, platW, platH, 25);

    // --- Game Config ---
    this.gridSize = 60;
    this.offsetX = 350;
    this.offsetY = 50;
    this.rows = 5;
    this.cols = 5;

    // Map: 0=Path, 1=Wall, 2=Start, 3=Goal
    this.levelMap = [
      [2, 0, 1, 0, 0],
      [1, 0, 1, 0, 1],
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 0, 1, 3],
    ];

    // --- Draw Map (Toy Theme) ---
    this.walls = this.add.group();

    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        let type = this.levelMap[r][c];
        let x = this.offsetX + c * this.gridSize;
        let y = this.offsetY + r * this.gridSize;

        // Floor Tile (Checkerboard Pastel)
        let tile = this.add.graphics();
        let color = (r + c) % 2 === 0 ? 0xffffff : 0xdff9fb; // White & Pale Blue
        tile.fillStyle(color, 0.8);
        tile.fillRoundedRect(
          x + 2,
          y + 2,
          this.gridSize - 4,
          this.gridSize - 4,
          8,
        );

        if (type === 1) {
          // Wall (Toy Block)
          let w = this.add.container(x, y);
          let block = this.add.graphics();

          let blockColor = 0xff6b81; // Soft Red
          if ((r + c) % 3 === 0) blockColor = 0xffa502; // Orange
          if ((r + c) % 3 === 1) blockColor = 0x1e90ff; // Blue

          // Block Base
          block.fillStyle(blockColor);
          block.fillRoundedRect(4, 4, this.gridSize - 8, this.gridSize - 8, 8);

          // Shadow
          block.fillStyle(0x000000, 0.2);
          block.fillRoundedRect(4, this.gridSize - 8, this.gridSize - 8, 4, 2);

          // Top Highlight (Plastic look)
          block.fillStyle(0xffffff, 0.3);
          block.fillRoundedRect(8, 8, this.gridSize - 16, 10, 4);

          // Eyes (Cute)
          block.fillStyle(0xffffff);
          block.fillCircle(18, 25, 6);
          block.fillCircle(42, 25, 6);
          block.fillStyle(0x000000);
          block.fillCircle(18, 25, 2);
          block.fillCircle(42, 25, 2);

          w.add(block);
          this.walls.add(w);

          // Bobbing Animation
          this.tweens.add({
            targets: w,
            y: y + 2,
            duration: 1500 + Math.random() * 1000,
            yoyo: true,
            repeat: -1,
            ease: "Sine.easeInOut",
          });
        } else if (type === 2) {
          // Start (Rainbow Zone)
          this.startPos = { r, c };
          let pad = this.add.graphics();
          let cx = x + this.gridSize / 2;
          let cy = y + this.gridSize / 2;

          pad.fillStyle(0x2ecc71, 0.5);
          pad.fillCircle(cx, cy, 25);

          // Rotating dashed ring
          let ring = this.add.graphics();
          ring.lineStyle(3, 0xffffff);
          ring.strokeCircle(0, 0, 22);
          let ringCont = this.add.container(cx, cy);
          ringCont.add(ring);

          this.tweens.add({
            targets: ringCont,
            angle: 360,
            duration: 4000,
            repeat: -1,
          });
        } else if (type === 3) {
          // Goal (Golden Star with Sparkles)
          let cx = x + this.gridSize / 2;
          let cy = y + this.gridSize / 2;

          let goalContainer = this.add.container(cx, cy);

          let star = this.add
            .text(0, 0, "⭐", { fontSize: "40px" })
            .setOrigin(0.5);

          // Sparkles around star
          let sparkles = this.add.graphics();
          sparkles.fillStyle(0xffff00);
          sparkles.fillCircle(-20, -20, 3);
          sparkles.fillCircle(20, 20, 4);
          sparkles.fillCircle(-20, 20, 2);
          sparkles.fillCircle(20, -20, 3);

          goalContainer.add([sparkles, star]);

          // Float & Spin & Pulse
          this.tweens.add({
            targets: goalContainer,
            y: cy - 10,
            angle: 10,
            scale: 1.1,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: "Sine.easeInOut",
          });

          this.tweens.add({
            targets: sparkles,
            alpha: 0,
            duration: 500,
            yoyo: true,
            repeat: -1,
          });
        }
      }
    }

    // --- Player (Smiley) ---
    let px = this.offsetX + this.startPos.c * this.gridSize + 30;
    let py = this.offsetY + this.startPos.r * this.gridSize + 30;

    this.player = this.add.container(px, py);

    let body = this.add.graphics();
    body.fillStyle(0xf1c40f); // Yellow
    body.fillCircle(0, 0, 20);
    body.lineStyle(2, 0xf39c12);
    body.strokeCircle(0, 0, 20);

    // Face
    body.fillStyle(0x2c3e50);
    body.fillCircle(-7, -5, 3); // Left Eye
    body.fillCircle(7, -5, 3); // Right Eye

    // Smile
    body.lineStyle(2, 0x2c3e50);
    body.beginPath();
    body.arc(0, 0, 10, 0, Math.PI, false);
    body.strokePath();

    this.player.add(body);
    this.player.r = this.startPos.r;
    this.player.c = this.startPos.c;

    // Bounce Animation
    this.tweens.add({
      targets: this.player,
      scaleY: 0.9,
      scaleX: 1.1,
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });

    // --- Command Dashboard (Toy UI) ---
    this.commandSlots = [];
    this.commands = [0, 0, 0, 0, 0, 0, 0, 0]; // 8 slots

    let uiY = 420;

    // Dashboard Panel
    let dashW = 780;
    let dashH = 100;
    let dashX = 500;
    let dashY = uiY; // Center Y

    let dashboard = this.add.container(dashX, dashY);
    let dashBg = this.add.graphics();

    // Fun Panel
    dashBg.fillStyle(0xfff200); // Bright Yellow
    dashBg.fillRoundedRect(-dashW / 2, -dashH / 2, dashW, dashH, 30);
    dashBg.lineStyle(5, 0xff9f43); // Orange Border
    dashBg.strokeRoundedRect(-dashW / 2, -dashH / 2, dashW, dashH, 30);

    dashboard.add(dashBg);

    // Calculate centering for 8 slots
    let startX = dashX - 4 * 70 + 35 - 50;

    for (let i = 0; i < 8; i++) {
      let x = startX + i * 70;
      let slot = this.add.container(x, uiY);

      // Slot Background (Colorful Box)
      let bg = this.add.graphics();

      // Box
      bg.fillStyle(0xffffff);
      bg.fillRoundedRect(-30, -30, 60, 60, 15);
      bg.lineStyle(3, 0x54a0ff); // Blue Border
      bg.strokeRoundedRect(-30, -30, 60, 60, 15);

      // Emoji Icon Placeholder (Text)
      let icon = this.add
        .text(0, 0, "⬜", {
          fontSize: "32px",
          align: "center",
          color: "#bdc3c7",
        })
        .setOrigin(0.5);

      slot.add([bg, icon]);
      slot.setSize(60, 60);
      slot.setInteractive({ useHandCursor: true });
      slot.index = i;
      slot.val = 0;
      slot.icon = icon;
      slot.bg = bg;

      // Pulse Animation (Attention Grabber)
      this.tweens.add({
        targets: slot,
        scaleX: 1.05,
        scaleY: 1.05,
        duration: 800,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut",
        delay: i * 100, // Stagger effect
      });

      slot.on("pointerdown", () => {
        if (this.isRunning) return;
        this.toggleCommand(slot);

        // Pop animation
        this.tweens.add({
          targets: slot,
          scale: 0.8,
          duration: 100,
          yoyo: true,
        });
      });

      // Hover effect
      slot.on("pointerover", () => {
        bg.clear();
        bg.fillStyle(0xc7ecee);
        bg.fillRoundedRect(-30, -30, 60, 60, 15);
        bg.lineStyle(4, 0x2e86de);
        bg.strokeRoundedRect(-30, -30, 60, 60, 15);
      });
      slot.on("pointerout", () => {
        bg.clear();
        bg.fillStyle(0xffffff);
        bg.fillRoundedRect(-30, -30, 60, 60, 15);
        bg.lineStyle(3, 0x54a0ff);
        bg.strokeRoundedRect(-30, -30, 60, 60, 15);
      });

      this.commandSlots.push(slot);
    }

    // --- Hand Guide Animation ---
    // Floating Hand pointing at the first slot initially
    this.handGuide = this.add
      .text(startX, uiY + 50, "👆", { fontSize: "40px" })
      .setOrigin(0.5);
    this.tweens.add({
      targets: this.handGuide,
      y: uiY + 60,
      duration: 500,
      yoyo: true,
      repeat: -1,
    });

    // --- Control Buttons (Toy Style) ---
    let btnX = dashX + dashW / 2 - 80;

    // Run Button
    let runBtn = this.add.container(btnX, uiY - 20);
    let runBg = this.add.graphics();

    runBg.fillStyle(0x00d2d3); // Cyan
    runBg.fillRoundedRect(-35, -20, 70, 40, 20);
    runBg.lineStyle(3, 0x01a3a4);
    runBg.strokeRoundedRect(-35, -20, 70, 40, 20);

    let runText = this.add
      .text(0, 0, "▶", { fontSize: "28px", color: "#ffffff" })
      .setOrigin(0.5);

    runBtn.add([runBg, runText]);
    runBtn.setSize(70, 40);
    runBtn.setInteractive({ useHandCursor: true });

    runBtn.on("pointerdown", () => {
      if (!this.isRunning) {
        runBtn.setScale(0.9);
        this.time.delayedCall(100, () => runBtn.setScale(1));
        this.runSequence();
      }
    });

    // Reset Button
    let resetBtn = this.add.container(btnX, uiY + 25);
    let resetBg = this.add.graphics();

    resetBg.fillStyle(0xff6b6b); // Red
    resetBg.fillRoundedRect(-35, -15, 70, 30, 15);
    resetBg.lineStyle(3, 0xee5253);
    resetBg.strokeRoundedRect(-35, -15, 70, 30, 15);

    let resetText = this.add
      .text(0, 0, "↺", { fontSize: "24px", color: "#ffffff" })
      .setOrigin(0.5);

    resetBtn.add([resetBg, resetText]);
    resetBtn.setSize(70, 30);
    resetBtn.setInteractive({ useHandCursor: true });
    resetBtn.on("pointerdown", () => {
      resetBtn.setScale(0.9);
      this.time.delayedCall(100, () => resetBtn.setScale(1));
      this.resetPlayer();
    });

    // Instructions removed as requested

    this.isRunning = false;
  }

  // createHoloScreen removed

  drawCommandIcon(textObj, val) {
    // val: 0=None, 1=Up, 2=Right, 3=Down, 4=Left
    if (val === 0) {
      textObj.setText("⬜");
      textObj.setColor("#bdc3c7");
    } else if (val === 1) {
      textObj.setText("👆🏻"); // Up
      textObj.setColor("#ffffff");
    } else if (val === 2) {
      textObj.setText("👉🏻"); // Right
      textObj.setColor("#ffffff");
    } else if (val === 3) {
      textObj.setText("👇🏻"); // Down
      textObj.setColor("#ffffff");
    } else if (val === 4) {
      textObj.setText("👈🏻"); // Left
      textObj.setColor("#ffffff");
    }
  }

  toggleCommand(slot) {
    slot.val = (slot.val + 1) % 5;
    this.drawCommandIcon(slot.icon, slot.val);

    // Animation
    this.tweens.add({ targets: slot, scale: 0.9, duration: 50, yoyo: true });
  }

  runSequence() {
    this.isRunning = true;
    // Store value and original index to highlight the correct slot
    let sequence = this.commandSlots
      .map((s, i) => ({ val: s.val, index: i }))
      .filter((item) => item.val !== 0);

    if (sequence.length === 0) {
      this.isRunning = false;
      return;
    }

    this.executeStep(sequence, 0);
  }

  executeStep(sequence, index) {
    if (index >= sequence.length) {
      this.isRunning = false;
      return;
    }

    let cmd = sequence[index].val;
    let slotIndex = sequence[index].index;
    let dr = 0,
      dc = 0;

    if (cmd === 1) dr = -1; // Up
    if (cmd === 2) dc = 1; // Right
    if (cmd === 3) dr = 1; // Down
    if (cmd === 4) dc = -1; // Left

    // Highlight current command
    this.tweens.add({
      targets: this.commandSlots[slotIndex],
      alpha: 0.5,
      duration: 200,
      yoyo: true,
    });

    let nextR = this.player.r + dr;
    let nextC = this.player.c + dc;

    // Check Bounds
    if (nextR < 0 || nextR >= this.rows || nextC < 0 || nextC >= this.cols) {
      this.failMove();
      return;
    }

    // Check Wall
    if (this.levelMap[nextR][nextC] === 1) {
      this.failMove();
      return;
    }

    // Move
    this.player.r = nextR;
    this.player.c = nextC;

    // Leave Ghost Trail
    let ghost = this.add.graphics({ x: this.player.x, y: this.player.y });
    ghost.fillStyle(0x34495e, 0.5);
    ghost.fillCircle(0, 0, 15);
    this.tweens.add({
      targets: ghost,
      alpha: 0,
      scale: 0,
      duration: 500,
      onComplete: () => ghost.destroy(),
    });

    this.tweens.add({
      targets: this.player,
      x: this.offsetX + nextC * this.gridSize + 30,
      y: this.offsetY + nextR * this.gridSize + 30,
      duration: 400,
      onComplete: () => {
        // Check Win
        if (this.levelMap[nextR][nextC] === 3) {
          this.winLevel();
        } else {
          this.time.delayedCall(100, () =>
            this.executeStep(sequence, index + 1),
          );
        }
      },
    });
  }

  failMove() {
    this.cameras.main.shake(200, 0.01);

    // Visual feedback only
    let flash = this.add.rectangle(500, 250, 1000, 500, 0xff0000);
    flash.alpha = 0;
    this.tweens.add({
      targets: flash,
      alpha: 0.5,
      duration: 100,
      yoyo: true,
      onComplete: () => flash.destroy(),
    });

    this.time.delayedCall(1000, () => this.scene.restart());
  }

  resetPlayer() {
    this.scene.restart();
  }

  winLevel() {
    // --- Victory Overlay ---
    
    // 1. Dark Overlay (Fade in)
    let overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.6);
    overlay.fillRect(0, 0, 1000, 500);
    overlay.alpha = 0;
    this.tweens.add({ targets: overlay, alpha: 1, duration: 500 });

    // 2. Confetti Explosion
    // Create confetti texture if not exists
    if (!this.textures.exists("confetti")) {
        let g = this.make.graphics({ x: 0, y: 0, add: false });
        g.fillStyle(0xffffff);
        g.fillRect(0, 0, 10, 10);
        g.generateTexture("confetti", 10, 10);
    }

    let particles = this.add.particles("confetti");
    
    // Emitter
    let emitter = particles.createEmitter({
        x: 500,
        y: -50, // Start from top
        speed: { min: 200, max: 500 },
        angle: { min: 45, max: 135 },
        scale: { start: 1, end: 0.5 },
        lifespan: 3000,
        gravityY: 200,
        quantity: 2,
        frequency: 50,
        rotate: { min: 0, max: 360 },
        tint: [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff] // Rainbow colors
    });

    // Big Burst at center
    particles.createEmitter({
        x: 500,
        y: 250,
        speed: { min: 100, max: 400 },
        angle: { min: 0, max: 360 },
        scale: { start: 1.5, end: 0 },
        lifespan: 2000,
        gravityY: 100,
        quantity: 50,
        tint: [0xf1c40f, 0xe74c3c, 0x3498db, 0x9b59b6]
    }).explode();

    // 3. Congratulations Message
    let msgContainer = this.add.container(500, 200);
    
    let msgText = this.add.text(0, 0, "¡Felicidades!", {
        fontSize: '64px',
        color: '#ffffff',
        fontStyle: 'bold',
        stroke: '#f39c12',
        strokeThickness: 8,
        shadow: { offsetX: 2, offsetY: 2, color: '#000', blur: 5, fill: true }
    }).setOrigin(0.5);

    let subText = this.add.text(0, 60, "¡Has completado el nivel!", {
        fontSize: '24px',
        color: '#ecf0f1',
        fontStyle: 'bold'
    }).setOrigin(0.5);

    msgContainer.add([msgText, subText]);
    msgContainer.setScale(0);

    this.tweens.add({
        targets: msgContainer,
        scale: 1,
        angle: 360, // Spin effect
        duration: 1000,
        ease: 'Back.out'
    });

    // 4. "Play Again" Button
    let btn = this.add.container(500, 350);
    
    let btnBg = this.add.graphics();
    btnBg.fillStyle(0x2ecc71);
    btnBg.fillRoundedRect(-100, -30, 200, 60, 15);
    btnBg.lineStyle(4, 0x27ae60);
    btnBg.strokeRoundedRect(-100, -30, 200, 60, 15);

    let btnText = this.add.text(0, 0, "Volver a Jugar", {
        fontSize: '24px',
        color: '#ffffff',
        fontStyle: 'bold'
    }).setOrigin(0.5);

    btn.add([btnBg, btnText]);
    btn.setSize(200, 60);
    btn.setInteractive({ useHandCursor: true });
    btn.alpha = 0;

    // Fade in button after message
    this.tweens.add({
        targets: btn,
        alpha: 1,
        y: 350,
        duration: 500,
        delay: 1000,
        ease: 'Power2'
    });

    // Button Action
    btn.on('pointerdown', () => {
        // Pop animation
        this.tweens.add({
            targets: btn,
            scale: 0.9,
            duration: 100,
            yoyo: true,
            onComplete: () => {
                this.scene.start('Level1'); // Restart Game from Level 1
            }
        });
    });
    
    // Hover effect
    btn.on('pointerover', () => {
        btnBg.clear();
        btnBg.fillStyle(0x27ae60);
        btnBg.fillRoundedRect(-100, -30, 200, 60, 15);
        btn.setScale(1.05);
    });
    btn.on('pointerout', () => {
        btnBg.clear();
        btnBg.fillStyle(0x2ecc71);
        btnBg.fillRoundedRect(-100, -30, 200, 60, 15);
        btn.setScale(1);
    });
  }
}
