class Level2 extends Phaser.Scene {
  constructor() {
    super({ key: "Level2" });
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

    // --- Background (Retro Gamer Theme) ---
    let bg = this.add.graphics();
    // Dark Arcade/Console Background
    bg.fillGradientStyle(0x1a1a2e, 0x1a1a2e, 0x16213e, 0x16213e, 1);
    bg.fillRect(0, 0, 1000, 500);

    // Pixel Grid Effect
    let gridGfx = this.add.graphics();
    gridGfx.lineStyle(1, 0x303050, 0.5);
    for (let i = 0; i < 1000; i += 20) {
      gridGfx.moveTo(i, 0);
      gridGfx.lineTo(i, 500);
    }
    for (let i = 0; i < 500; i += 20) {
      gridGfx.moveTo(0, i);
      gridGfx.lineTo(1000, i);
    }
    gridGfx.strokePath();

    // Vignette (Dark)
    let vignette = this.add.graphics();
    vignette.fillGradientStyle(
      0x000000,
      0x000000,
      0x000000,
      0x000000,
      0,
      0,
      0.8,
      0.8,
    );
    vignette.fillRect(0, 0, 1000, 500);

    // Grid details
    this.rows = 4;
    this.cols = 6;
    this.tileSize = 100;
    this.grid = [];
    this.offsetX = (1000 - this.cols * this.tileSize) / 2;
    this.offsetY = (500 - this.rows * this.tileSize) / 2;

    // Create Tiles
    this.createLevel();

    // Scramble
    this.scrambleGrid();

    // Guides: Add visual cues for flow
    this.guideLayer = this.add.graphics();
    this.sparks = this.add.group(); // For spark animations

    // Initial check
    this.updateFlow();

    this.inputBlocked = false;

    // Hint Timer
    this.lastInteractionTime = this.time.now;
    this.hintTween = null;
  }

  update(time, delta) {
    if (this.inputBlocked) return;

    // Idle Hint Logic: If no interaction for 3 seconds, pulse the next correct piece
    if (time - this.lastInteractionTime > 3000) {
      if (!this.hintTween || !this.hintTween.isPlaying()) {
        this.pulseNextPiece();
      }
    }
  }

  createLevel() {
    // 1=Top, 2=Right, 4=Bottom, 8=Left
    // Solution Mask
    this.solutionMap = [
      [5, 5, 5, 5, 5, 5], // Row 0
      [10, 12, 5, 6, 12, 5], // Row 1
      [5, 3, 10, 9, 3, 10], // Row 2
      [5, 5, 5, 5, 5, 5], // Row 3
    ];

    // Track the correct path sequence for hints
    this.pathSequence = [
      { r: 1, c: 0 },
      { r: 1, c: 1 },
      { r: 2, c: 1 },
      { r: 2, c: 2 },
      { r: 2, c: 3 },
      { r: 1, c: 3 },
      { r: 1, c: 4 },
      { r: 2, c: 4 },
      { r: 2, c: 5 },
    ];

    for (let r = 0; r < this.rows; r++) {
      this.grid[r] = [];
      for (let c = 0; c < this.cols; c++) {
        this.grid[r][c] = this.createTile(r, c, this.solutionMap[r][c]);
      }
    }

    // --- Input Indicator (Joystick Arcade) ---
    let inPort = this.add.graphics();
    let ix = this.offsetX - 40;
    let iy = this.offsetY + 150;

    // Cable Connector
    inPort.fillStyle(0x7f8c8d);
    inPort.fillRect(ix + 10, iy - 10, 40, 20);

    // Joystick Base
    inPort.fillStyle(0xe74c3c); // Arcade Red Base
    inPort.fillRoundedRect(ix - 30, iy - 40, 60, 80, 5);
    // Panel Detail
    inPort.fillStyle(0xc0392b);
    inPort.fillRect(ix - 20, iy - 30, 40, 60);

    // Stick Shaft
    inPort.lineStyle(6, 0xbdc3c7);
    inPort.beginPath();
    inPort.moveTo(ix, iy);
    inPort.lineTo(ix, iy - 40);
    inPort.strokePath();

    // Ball Top
    inPort.fillStyle(0xf1c40f); // Yellow Ball
    inPort.fillCircle(ix, iy - 40, 15);
    inPort.lineStyle(2, 0xf39c12);
    inPort.strokeCircle(ix, iy - 40, 15);

    // --- Output Indicator (Retro TV Console) ---
    let outPort = this.add.graphics();
    let ox = this.offsetX + 6 * 100 + 80; // Moved further right
    let oy = this.offsetY + 2 * 100 + 50;

    // TV Box
    outPort.fillStyle(0x2c3e50); // Dark Blue TV
    outPort.fillRoundedRect(ox - 40, oy - 40, 80, 80, 10);

    // Screen (Off)
    outPort.fillStyle(0x000000);
    outPort.fillRect(ox - 30, oy - 30, 60, 50);

    // Screen (On - Glitchy Green)
    let screen = this.add.graphics();
    screen.fillStyle(0x2ecc71); // Green Screen
    screen.fillRect(ox - 30, oy - 30, 60, 50);
    screen.alpha = 0; // Start Off
    this.tvScreen = screen; // Save ref for win effect

    // Antenna
    outPort.lineStyle(2, 0xbdc3c7);
    outPort.beginPath();
    outPort.moveTo(ox, oy - 40);
    outPort.lineTo(ox - 20, oy - 70);
    outPort.moveTo(ox, oy - 40);
    outPort.lineTo(ox + 20, oy - 70);
    outPort.strokePath();

    // Buttons
    outPort.fillStyle(0xe74c3c);
    outPort.fillCircle(ox + 20, oy + 30, 5);
    outPort.fillStyle(0xf1c40f);
    outPort.fillCircle(ox + 30, oy + 30, 5);

    // Cable Connector
    outPort.fillStyle(0x7f8c8d);
    outPort.fillRect(ox - 120, oy, 90, 20); // Longer cable to connect to grid
  }

  createTile(r, c, baseMask) {
    let x = this.offsetX + c * this.tileSize + this.tileSize / 2;
    let y = this.offsetY + r * this.tileSize + this.tileSize / 2;

    let container = this.add.container(x, y);

    // --- Tile Base (Retro Cartridge) ---
    let bg = this.add.graphics();
    // Dark Grey Plastic
    bg.fillStyle(0x2d3436, 1);
    bg.fillRoundedRect(-48, -48, 96, 96, 4);
    // Bevel/Highlight
    bg.lineStyle(2, 0x636e72);
    bg.strokeRoundedRect(-48, -48, 96, 96, 4);

    // Tech Details (Lines)
    bg.lineStyle(2, 0x000000, 0.3);
    bg.beginPath();
    bg.moveTo(-40, -40);
    bg.lineTo(-30, -40);
    bg.moveTo(40, -40);
    bg.lineTo(30, -40);
    bg.strokePath();

    container.add(bg);

    // Pipe Graphics
    let pipe = this.add.graphics();
    container.add(pipe);
    container.pipe = pipe;
    container.bg = bg;

    // Logic
    container.baseMask = baseMask;
    container.rotationIndex = 0; // 0..3
    container.currentMask = baseMask;
    container.isPowered = false;
    container.row = r;
    container.col = c;

    // Interaction
    container.setSize(96, 96);
    container.setInteractive();
    container.on("pointerdown", () => {
      if (!this.inputBlocked) {
        this.lastInteractionTime = this.time.now;
        // Stop any active hint tween
        if (this.hintTween) {
          this.hintTween.stop();
          this.hintTween = null;
          // Reset scales and colors
          for (let row of this.grid) {
            for (let t of row) {
              t.setScale(1);
              t.bg.clear();
              // Redraw Base
              t.bg.fillStyle(0x2d3436, 1);
              t.bg.fillRoundedRect(-48, -48, 96, 96, 4);
              t.bg.lineStyle(2, 0x636e72);
              t.bg.strokeRoundedRect(-48, -48, 96, 96, 4);
            }
          }
        }
        this.rotateTile(container);
      }
    });

    this.drawPipe(container);
    return container;
  }

  scrambleGrid() {
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        let tile = this.grid[r][c];
        let turns = Phaser.Math.Between(1, 3);
        tile.rotationIndex = turns;
        tile.angle = turns * 90;
        tile.currentMask = this.getRotatedMask(tile.baseMask, turns);
      }
    }
  }

  getRotatedMask(mask, turns) {
    for (let i = 0; i < turns; i++) {
      let newMask = 0;
      if (mask & 1) newMask |= 2;
      if (mask & 2) newMask |= 4;
      if (mask & 4) newMask |= 8;
      if (mask & 8) newMask |= 1;
      mask = newMask;
    }
    return mask;
  }

  rotateTile(container) {
    if (container.isTweening) return;
    container.isTweening = true;

    let targetAngle = container.angle + 90;

    this.tweens.add({
      targets: container,
      angle: targetAngle,
      duration: 300,
      ease: "Back.out",
      onComplete: () => {
        container.isTweening = false;
        container.rotationIndex = (container.rotationIndex + 1) % 4;
        container.currentMask = this.getRotatedMask(
          container.baseMask,
          container.rotationIndex,
        );
        this.updateFlow();
      },
    });
  }

  drawPipe(container) {
    let g = container.pipe;
    g.clear();

    // 1. Pipe Body (Dark Cable)
    g.lineStyle(16, 0x1e272e, 1);
    this.drawPipeShape(g, container.baseMask);

    // 2. Inner Highlight (Unpowered Grey)
    g.lineStyle(8, 0x34495e, 1);
    this.drawPipeShape(g, container.baseMask);

    // 3. Power Flow (If Powered)
    if (container.isPowered) {
      g.lineStyle(10, 0x00ff00, 1); // Neon Green
      this.drawPipeShape(g, container.baseMask);

      // Glow effect
      g.lineStyle(4, 0xccffcc, 0.8);
      this.drawPipeShape(g, container.baseMask);
    }

    // 4. Joint/Hub
    g.fillStyle(0x2d3436, 1); // Dark Joint
    g.fillCircle(0, 0, 14);
    g.lineStyle(2, 0x636e72);
    g.strokeCircle(0, 0, 14);

    if (container.isPowered) {
      g.fillStyle(0x00ff00, 1);
      g.fillCircle(0, 0, 6);
    } else {
      g.fillStyle(0x57606f, 1);
      g.fillCircle(0, 0, 6);
    }
  }

  drawPipeShape(g, mask, offset = 0) {
    if (mask & 1) {
      // Top
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -48);
      g.strokePath();
    }
    if (mask & 2) {
      // Right
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(48, 0);
      g.strokePath();
    }
    if (mask & 4) {
      // Bottom
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, 48);
      g.strokePath();
    }
    if (mask & 8) {
      // Left
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(-48, 0);
      g.strokePath();
    }
  }

  updateFlow() {
    // Reset all
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        this.grid[r][c].isPowered = false;
      }
    }

    this.sparks.clear(true, true);

    let queue = [];
    let startNode = this.grid[1][0];
    if (startNode.currentMask & 8) {
      startNode.isPowered = true;
      queue.push(startNode);
    }

    while (queue.length > 0) {
      let curr = queue.shift();
      let r = curr.row;
      let c = curr.col;
      let mask = curr.currentMask;

      // Neighbors check
      this.checkNeighbor(
        r,
        c,
        mask,
        1,
        r - 1,
        c,
        4,
        queue,
        curr.x,
        curr.y - 45,
      ); // Top
      this.checkNeighbor(
        r,
        c,
        mask,
        2,
        r,
        c + 1,
        8,
        queue,
        curr.x + 45,
        curr.y,
      ); // Right
      this.checkNeighbor(
        r,
        c,
        mask,
        4,
        r + 1,
        c,
        1,
        queue,
        curr.x,
        curr.y + 45,
      ); // Bottom
      this.checkNeighbor(
        r,
        c,
        mask,
        8,
        r,
        c - 1,
        2,
        queue,
        curr.x - 45,
        curr.y,
      ); // Left
    }

    // Redraw all
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        this.drawPipe(this.grid[r][c]);
      }
    }

    // Check Win
    let endNode = this.grid[2][5];
    if (endNode.isPowered && endNode.currentMask & 2) {
      if (this.tvScreen) this.tvScreen.alpha = 1; // Turn on TV
      this.winLevel();
    }
  }

  checkNeighbor(r, c, mask, dir, nr, nc, matchDir, queue, sparkX, sparkY) {
    if (mask & dir && nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
      let next = this.grid[nr][nc];
      if (next.currentMask & matchDir) {
        if (!next.isPowered) {
          next.isPowered = true;
          queue.push(next);
        }
      } else {
        this.createSpark(sparkX, sparkY);
      }
    }
  }

  createSpark(x, y) {
    let spark = this.add.circle(x, y, 3, 0xffaa00);
    this.sparks.add(spark);
    this.tweens.add({
      targets: spark,
      alpha: 0,
      scale: 3,
      duration: 400,
      loop: -1,
    });
  }

  pulseNextPiece() {
    for (let pos of this.pathSequence) {
      let tile = this.grid[pos.r][pos.c];
      if (tile.rotationIndex !== 0) {
        tile.isHinting = true;
        tile.bg.clear();
        tile.bg.fillGradientStyle(0x2980b9, 0x2980b9, 0x1f618d, 0x1f618d, 1);
        tile.bg.fillRoundedRect(-48, -48, 96, 96, 5);

        this.hintTween = this.tweens.add({
          targets: tile,
          scale: 1.1,
          duration: 500,
          yoyo: true,
          repeat: -1,
        });
        return;
      }
    }
  }

  winLevel() {
    if (this.inputBlocked) return;
    this.inputBlocked = true;

    this.cameras.main.flash(500);

    // Visual Victory - No Text
    // Create a big energy pulse
    let pulse = this.add.circle(
      this.offsetX + 300,
      this.offsetY + 200,
      10,
      0x00ffff,
    );
    this.tweens.add({
      targets: pulse,
      scale: 50,
      alpha: 0,
      duration: 1500,
      ease: "Power2",
    });

    this.time.delayedCall(1500, () => {
      this.scene.start("Level3");
    });
  }
}
