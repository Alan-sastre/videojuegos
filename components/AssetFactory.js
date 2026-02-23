// AssetFactory.js - High Fidelity Procedural Vector Graphics
// This factory creates complex, high-resolution graphic assets using Phaser.Graphics
// to simulate AAA quality UI and objects without needing large external image files.

class AssetFactory {
  constructor(scene) {
    this.scene = scene;
  }

  // Helper to draw quadratic bezier using points approximation
  drawQuadCurve(graphics, startX, startY, cx, cy, endX, endY) {
    let curve = new Phaser.Curves.QuadraticBezier(
      new Phaser.Math.Vector2(startX, startY),
      new Phaser.Math.Vector2(cx, cy),
      new Phaser.Math.Vector2(endX, endY),
    );
    let points = curve.getPoints(10);
    points.forEach((p) => graphics.lineTo(p.x, p.y));
  }

  createHero(x, y) {
    let container = this.scene.add.container(x, y);

    // Dynamic pose for running
    let bodyGroup = this.scene.add.group();

    // Head
    let head = this.scene.add.graphics();
    head.fillStyle(0xf1c27d, 1); // Skin
    head.fillCircle(0, -50, 25);

    // Hair (Spiky)
    let hair = this.scene.add.graphics();
    hair.fillStyle(0x8e44ad, 1); // Purple hair
    hair.beginPath();
    hair.moveTo(-25, -55);
    hair.lineTo(-10, -80);
    hair.lineTo(0, -60);
    hair.lineTo(10, -85);
    hair.lineTo(25, -55);
    hair.arc(0, -50, 26, Math.PI, 0, false);
    hair.closePath();
    hair.fillPath();

    // Bandana
    let bandana = this.scene.add.graphics();
    bandana.fillStyle(0xe74c3c, 1); // Red
    bandana.fillRect(-26, -60, 52, 10);
    // Bandana tails
    bandana.fillTriangle(-25, -55, -45, -50, -45, -60);

    // Body
    let torso = this.scene.add.graphics();
    torso.fillStyle(0x3498db, 1); // Blue shirt
    torso.fillRoundedRect(-20, -25, 40, 50, 5);

    // Arms (Running pose)
    let leftArm = this.scene.add.graphics();
    leftArm.lineStyle(12, 0xf1c27d);
    leftArm.beginPath();
    leftArm.moveTo(0, -20);
    leftArm.lineTo(-20, 0); // Elbow
    leftArm.lineTo(10, -10); // Hand
    leftArm.strokePath();

    let rightArm = this.scene.add.graphics();
    rightArm.lineStyle(12, 0xf1c27d);
    rightArm.beginPath();
    rightArm.moveTo(0, -20);
    rightArm.lineTo(20, 0); // Elbow
    rightArm.lineTo(-10, -10); // Hand
    rightArm.strokePath();

    // Legs (Running pose)
    let leftLeg = this.scene.add.graphics();
    leftLeg.lineStyle(14, 0x2c3e50); // Dark pants
    leftLeg.beginPath();
    leftLeg.moveTo(-10, 25);
    leftLeg.lineTo(-30, 40); // Knee
    leftLeg.lineTo(-20, 60); // Foot
    leftLeg.strokePath();

    let rightLeg = this.scene.add.graphics();
    rightLeg.lineStyle(14, 0x2c3e50);
    rightLeg.beginPath();
    rightLeg.moveTo(10, 25);
    rightLeg.lineTo(30, 30); // Knee
    rightLeg.lineTo(40, 50); // Foot
    rightLeg.strokePath();

    container.add([
      rightArm,
      rightLeg,
      torso,
      leftLeg,
      leftArm,
      head,
      hair,
      bandana,
    ]);

    return container;
  }

  createBugEnemy(x, y) {
    let container = this.scene.add.container(x, y);

    // Pixel Art Style Bug (Vectorized pixels)
    let pixelSize = 10;
    let color = 0x2ecc71; // Green bug

    let g = this.scene.add.graphics();
    g.fillStyle(color, 1);

    // Body shape (Space Invader style)
    // Row 1
    g.fillRect(-2 * pixelSize, -4 * pixelSize, pixelSize, pixelSize);
    g.fillRect(2 * pixelSize, -4 * pixelSize, pixelSize, pixelSize);
    // Row 2
    g.fillRect(-3 * pixelSize, -3 * pixelSize, pixelSize, pixelSize);
    g.fillRect(3 * pixelSize, -3 * pixelSize, pixelSize, pixelSize);
    // Row 3 (Eyes)
    g.fillRect(-2 * pixelSize, -2 * pixelSize, pixelSize, pixelSize);
    g.fillRect(2 * pixelSize, -2 * pixelSize, pixelSize, pixelSize);
    g.fillStyle(0x000000, 1); // Eyes
    g.fillRect(-1 * pixelSize, -2 * pixelSize, pixelSize, pixelSize);
    g.fillRect(1 * pixelSize, -2 * pixelSize, pixelSize, pixelSize);
    g.fillStyle(color, 1);
    // Row 4
    g.fillRect(-3 * pixelSize, -1 * pixelSize, 7 * pixelSize, pixelSize);
    // Row 5
    g.fillRect(-3 * pixelSize, 0, pixelSize, pixelSize);
    g.fillRect(-1 * pixelSize, 0, pixelSize, pixelSize);
    g.fillRect(1 * pixelSize, 0, pixelSize, pixelSize);
    g.fillRect(3 * pixelSize, 0, pixelSize, pixelSize);
    // Row 6
    g.fillRect(-2 * pixelSize, 1 * pixelSize, pixelSize, pixelSize);
    g.fillRect(2 * pixelSize, 1 * pixelSize, pixelSize, pixelSize);

    container.add(g);

    // Glitch effect (random rects)
    let glitch = this.scene.add.graphics();
    glitch.fillStyle(0xff00ff, 0.5);
    glitch.fillRect(-40, -10, 80, 5);
    glitch.fillRect(-30, 20, 60, 2);

    container.add(glitch);

    return container;
  }

  createCursorHand(x, y) {
    let container = this.scene.add.container(x, y);

    let hand = this.scene.add.graphics();
    hand.fillStyle(0xffffff, 1);
    hand.lineStyle(4, 0x000000, 1);

    // Mickey mouse style glove hand pointing
    hand.beginPath();
    hand.moveTo(0, 0); // Index tip
    hand.lineTo(0, 40); // Index base
    hand.lineTo(-15, 40); // Thumb joint
    hand.lineTo(-25, 20); // Thumb tip
    hand.lineTo(-35, 30); // Thumb knuckle
    hand.lineTo(-20, 50); // Wrist L
    hand.lineTo(20, 50); // Wrist R
    hand.lineTo(30, 40); // Pinky knuckle
    hand.lineTo(30, 20); // Pinky tip
    hand.lineTo(20, 20); // Ring tip
    hand.lineTo(10, 20); // Middle tip
    hand.lineTo(10, 40); // Middle base
    hand.closePath();

    hand.fillPath();
    hand.strokePath();

    // Shadow
    let shadow = this.scene.add.graphics();
    shadow.fillStyle(0x000000, 0.3);
    shadow.fillCircle(0, 60, 15);
    shadow.scaleY = 0.3;

    container.add([shadow, hand]);

    return container;
  }

  // --- Helper: Gradients & Shadows ---

  createShadow(x, y, width, height, radius = 10) {
    let shadow = this.scene.add.graphics();
    shadow.fillStyle(0x000000, 0.3);
    shadow.fillRoundedRect(x + 5, y + 5, width, height, radius);
    // Gaussian blur simulation using multiple semi-transparent rects would be expensive,
    // sticking to simple drop shadow for performance but with alpha layering.
    return shadow;
  }

  // --- Level 1 Assets: Console Hardware ---

  createSwitchConsole(x, y) {
    let container = this.scene.add.container(x, y);

    // Main Body (Tablet)
    let body = this.scene.add.graphics();
    body.fillStyle(0x2c3e50, 1); // Dark Grey Matte
    body.fillRoundedRect(-150, -80, 300, 160, 10);

    // Screen (Glossy)
    let screen = this.scene.add.graphics();
    screen.fillStyle(0x000000, 1);
    screen.fillRoundedRect(-130, -70, 260, 140, 4);

    // Screen Reflection (Gloss)
    let reflection = this.scene.add.graphics();
    reflection.fillStyle(0xffffff, 0.1);
    reflection.beginPath();
    reflection.moveTo(-130, -70);
    reflection.lineTo(0, -70);
    reflection.lineTo(-130, 70);
    reflection.closePath();
    reflection.fillPath();

    // Left Joycon (Neon Blue)
    let leftJoy = this.scene.add.graphics();
    leftJoy.fillStyle(0x00c3e3, 1); // Neon Blue
    leftJoy.fillRoundedRect(-200, -80, 50, 160, {
      tl: 20,
      tr: 0,
      bl: 20,
      br: 0,
    });

    // Left Joycon Details (Buttons/Stick)
    let leftStick = this.scene.add.circle(-175, -40, 15, 0x222222);
    let dpad = this.scene.add.graphics();
    dpad.fillStyle(0x222222, 1);
    dpad.fillCircle(-175, 20, 5); // Up
    dpad.fillCircle(-175, 50, 5); // Down
    dpad.fillCircle(-190, 35, 5); // Left
    dpad.fillCircle(-160, 35, 5); // Right

    // Right Joycon (Neon Red)
    let rightJoy = this.scene.add.graphics();
    rightJoy.fillStyle(0xff4554, 1); // Neon Red
    rightJoy.fillRoundedRect(150, -80, 50, 160, {
      tl: 0,
      tr: 20,
      bl: 0,
      br: 20,
    });

    // Right Joycon Details
    let rightStick = this.scene.add.circle(175, 35, 15, 0x222222);
    let buttons = this.scene.add.graphics();
    buttons.fillStyle(0x222222, 1);
    buttons.fillCircle(175, -50, 5); // X
    buttons.fillCircle(175, -20, 5); // B
    buttons.fillCircle(160, -35, 5); // Y
    buttons.fillCircle(190, -35, 5); // A

    container.add([
      body,
      screen,
      reflection,
      leftJoy,
      leftStick,
      dpad,
      rightJoy,
      rightStick,
      buttons,
    ]);

    // Add shadow
    let shadow = this.createShadow(0, 0, 400, 160, 20);
    shadow.x = -200;
    shadow.y = -80;
    container.addAt(shadow, 0);

    return container;
  }

  createTV(x, y) {
    let container = this.scene.add.container(x, y);

    // TV Frame
    let frame = this.scene.add.graphics();
    frame.fillStyle(0x1a1a1a, 1); // Dark plastic
    frame.fillRoundedRect(-250, -150, 500, 300, 10);

    // Screen Area
    let screen = this.scene.add.rectangle(0, 0, 480, 280, 0x000000);

    // Stand
    let stand = this.scene.add.graphics();
    stand.fillStyle(0x333333, 1);
    stand.fillEllipse(0, 160, 200, 40);
    stand.fillRect(-20, 150, 40, 20); // Neck

    // Power LED (Red)
    let led = this.scene.add.circle(230, 130, 4, 0xff0000);

    // Screen Glare
    let glare = this.scene.add.graphics();
    glare.fillStyle(0xffffff, 0.05);
    glare.beginPath();
    glare.moveTo(-240, -140);
    glare.lineTo(0, -140);
    glare.lineTo(-240, 140);
    glare.closePath();
    glare.fillPath();

    container.add([stand, frame, screen, glare, led]);
    return container;
  }

  createCartridge(x, y, color = 0xffcc00) {
    let container = this.scene.add.container(x, y);

    let cart = this.scene.add.graphics();
    cart.fillStyle(0x555555, 1); // Grey plastic
    cart.fillRoundedRect(-30, -40, 60, 80, 5);

    // Sticker
    let sticker = this.scene.add.graphics();
    sticker.fillStyle(color, 1);
    sticker.fillRoundedRect(-25, -35, 50, 60, 2);

    // Contacts
    let contacts = this.scene.add.graphics();
    contacts.fillStyle(0xd4af37, 1); // Gold
    contacts.fillRect(-20, 40, 5, 10);
    contacts.fillRect(-10, 40, 5, 10);
    contacts.fillRect(0, 40, 5, 10);
    contacts.fillRect(10, 40, 5, 10);
    contacts.fillRect(20, 40, 5, 10);

    container.add([cart, sticker, contacts]);
    return container;
  }

  createCable(x, y, type) {
    let container = this.scene.add.container(x, y);

    // Connector Head
    let head = this.scene.add.graphics();
    head.fillStyle(0x333333, 1); // Dark rubber
    head.fillRoundedRect(-20, -15, 40, 30, 5);

    // Metal Plug
    let plug = this.scene.add.graphics();
    plug.fillStyle(0xc0c0c0, 1); // Silver

    if (type === "HDMI") {
      plug.fillRect(-15, -35, 30, 20); // Wide HDMI
      // Gold plating hint
      plug.lineStyle(2, 0xd4af37);
      plug.strokeRect(-15, -35, 30, 20);
    } else if (type === "Power") {
      plug.fillCircle(0, -25, 8); // Round power
    }

    // Cable wire segment (visual only)
    let wire = this.scene.add.graphics();
    wire.lineStyle(8, 0x222222);

    // Use Phaser.Curves for compatibility
    let curve = new Phaser.Curves.QuadraticBezier(
      new Phaser.Math.Vector2(0, 15),
      new Phaser.Math.Vector2(0, 50),
      new Phaser.Math.Vector2(20, 60),
    );
    curve.draw(wire);

    container.add([wire, plug, head]);
    return container;
  }

  // --- Level 2 Assets: Character Creator UI ---

  createEditorPanel(x, y, width, height) {
    let container = this.scene.add.container(x, y);

    // Panel Background (Glassmorphism)
    let bg = this.scene.add.graphics();
    bg.fillStyle(0x2c3e50, 0.9);
    bg.fillRoundedRect(-width / 2, -height / 2, width, height, 15);
    bg.lineStyle(2, 0x3498db, 0.5);
    bg.strokeRoundedRect(-width / 2, -height / 2, width, height, 15);

    container.add(bg);
    return container;
  }

  createCharacterBase(x, y) {
    let container = this.scene.add.container(x, y);

    // Realistic Mannequin Base - Enhanced Anatomy

    // Shadow
    let shadow = this.scene.add.graphics();
    shadow.fillStyle(0x000000, 0.2);
    shadow.fillEllipse(0, 130, 80, 20);
    container.add(shadow);

    // Skin Tone (Warmer, more natural)
    let skinColor = 0xf5cba7;
    let shadowColor = 0xe0b493;
    let highlightColor = 0xffdbac;

    // Legs
    let leftLeg = this.scene.add.graphics();
    // Thigh
    leftLeg.fillStyle(skinColor, 1);
    leftLeg.beginPath();
    leftLeg.moveTo(-40, 40);
    leftLeg.lineTo(-18, 40);
    leftLeg.lineTo(-20, 80); // Knee inward
    leftLeg.lineTo(-38, 80);
    leftLeg.closePath();
    leftLeg.fillPath();
    // Shin
    leftLeg.fillRoundedRect(-38, 80, 18, 35, 4);

    // Muscle Definition (Thigh shadow)
    leftLeg.fillStyle(shadowColor, 0.4);
    leftLeg.fillEllipse(-29, 60, 10, 25);

    // Knee Cap
    leftLeg.fillStyle(highlightColor, 0.6);
    leftLeg.fillEllipse(-29, 80, 8, 5);

    let rightLeg = this.scene.add.graphics();
    // Thigh
    rightLeg.fillStyle(skinColor, 1);
    rightLeg.beginPath();
    rightLeg.moveTo(18, 40);
    rightLeg.lineTo(40, 40);
    rightLeg.lineTo(38, 80);
    rightLeg.lineTo(20, 80);
    rightLeg.closePath();
    rightLeg.fillPath();
    // Shin
    rightLeg.fillRoundedRect(20, 80, 18, 35, 4);

    // Muscle Definition
    rightLeg.fillStyle(shadowColor, 0.4);
    rightLeg.fillEllipse(29, 60, 10, 25);

    // Knee Cap
    rightLeg.fillStyle(highlightColor, 0.6);
    rightLeg.fillEllipse(29, 80, 8, 5);

    // Feet (Shoes/Feet base)
    let leftFoot = this.scene.add.graphics();
    leftFoot.fillStyle(skinColor, 1);
    leftFoot.beginPath();
    leftFoot.moveTo(-36, 110);
    leftFoot.lineTo(-20, 110);
    leftFoot.lineTo(-15, 120);
    leftFoot.lineTo(-40, 120);
    leftFoot.closePath();
    leftFoot.fillPath();
    // Toes/Front
    leftFoot.fillRoundedRect(-42, 115, 25, 8, 3);

    let rightFoot = this.scene.add.graphics();
    rightFoot.fillStyle(skinColor, 1);
    rightFoot.beginPath();
    rightFoot.moveTo(20, 110);
    rightFoot.lineTo(36, 110);
    rightFoot.lineTo(40, 120);
    rightFoot.lineTo(15, 120);
    rightFoot.closePath();
    rightFoot.fillPath();
    // Toes/Front
    rightFoot.fillRoundedRect(17, 115, 25, 8, 3);

    // Torso (Anatomic Shape)
    let torso = this.scene.add.graphics();
    torso.fillStyle(skinColor, 1);

    // Main Body shape (Trapezoid for chest, taper for waist)
    torso.beginPath();
    torso.moveTo(-45, -25); // Shoulder L
    torso.lineTo(45, -25); // Shoulder R
    torso.lineTo(35, 20); // Waist R
    torso.lineTo(-35, 20); // Waist L
    torso.closePath();
    torso.fillPath();

    // Hips
    torso.fillRoundedRect(-35, 20, 70, 25, 10);

    // Chest Definition (Pectorals)
    torso.fillStyle(shadowColor, 0.3);
    torso.fillRoundedRect(-40, -15, 38, 25, 5); // Left Pec
    torso.fillRoundedRect(2, -15, 38, 25, 5); // Right Pec

    // Abs Definition
    torso.fillStyle(shadowColor, 0.2);
    torso.fillRoundedRect(-15, 15, 14, 10, 2);
    torso.fillRoundedRect(1, 15, 14, 10, 2);
    torso.fillRoundedRect(-15, 27, 14, 10, 2);
    torso.fillRoundedRect(1, 27, 14, 10, 2);

    // Neck
    let neck = this.scene.add.graphics();
    neck.fillStyle(skinColor, 1);
    neck.fillRect(-15, -45, 30, 25);

    // Neck Muscle (Sternocleidomastoid hint)
    neck.fillStyle(shadowColor, 0.4);
    neck.beginPath();
    neck.moveTo(-15, -45);
    neck.lineTo(-5, -20);
    neck.lineTo(-15, -20);
    neck.closePath();
    neck.fillPath();

    neck.beginPath();
    neck.moveTo(15, -45);
    neck.lineTo(5, -20);
    neck.lineTo(15, -20);
    neck.closePath();
    neck.fillPath();

    // Arms (Muscular)
    let leftArm = this.scene.add.graphics();
    // Deltoid (Shoulder)
    leftArm.fillStyle(skinColor, 1);
    leftArm.fillCircle(-50, -20, 18);
    // Bicep/Tricep
    leftArm.fillRoundedRect(-62, -20, 24, 40, 10);
    // Forearm
    leftArm.fillRoundedRect(-60, 15, 20, 45, 8);
    // Elbow
    leftArm.fillStyle(highlightColor, 0.5);
    leftArm.fillEllipse(-50, 15, 10, 8);

    let rightArm = this.scene.add.graphics();
    // Deltoid
    rightArm.fillStyle(skinColor, 1);
    rightArm.fillCircle(50, -20, 18);
    // Bicep/Tricep
    rightArm.fillRoundedRect(38, -20, 24, 40, 10);
    // Forearm
    rightArm.fillRoundedRect(40, 15, 20, 45, 8);
    // Elbow
    rightArm.fillStyle(highlightColor, 0.5);
    rightArm.fillEllipse(50, 15, 10, 8);

    // Hands
    let leftHand = this.scene.add.graphics();
    leftHand.fillStyle(skinColor, 1);
    leftHand.fillRoundedRect(-62, 55, 24, 20, 8);
    // Thumb
    leftHand.fillEllipse(-42, 60, 8, 12);

    let rightHand = this.scene.add.graphics();
    rightHand.fillStyle(skinColor, 1);
    rightHand.fillRoundedRect(38, 55, 24, 20, 8);
    // Thumb
    rightHand.fillEllipse(42, 60, 8, 12);

    // Head - More Realistic Shape
    let head = this.scene.add.graphics();
    head.fillStyle(skinColor, 1);

    // Cranium
    head.fillEllipse(0, -95, 72, 65);
    // Jaw/Cheeks - More defined
    head.beginPath();
    head.moveTo(-36, -95);
    head.lineTo(-34, -60); // Cheekbone L
    head.lineTo(-15, -45); // Chin L
    head.lineTo(15, -45); // Chin R
    head.lineTo(34, -60); // Cheekbone R
    head.lineTo(36, -95);
    head.closePath();
    head.fillPath();

    // Ears
    head.fillEllipse(-38, -80, 12, 18);
    head.fillEllipse(38, -80, 12, 18);
    // Inner Ear
    head.fillStyle(shadowColor, 1);
    head.fillEllipse(-38, -80, 6, 10);
    head.fillEllipse(38, -80, 6, 10);

    // Face Features
    let face = this.scene.add.graphics();

    // Eyes (More realistic almond shape)
    face.fillStyle(0xffffff, 1);
    // Left Eye
    face.beginPath();
    this.drawQuadCurve(face, -25, -80, -15, -88, -5, -80);
    this.drawQuadCurve(face, -5, -80, -15, -72, -25, -80);
    face.closePath();
    face.fillPath();
    // Right Eye
    face.beginPath();
    this.drawQuadCurve(face, 5, -80, 15, -88, 25, -80);
    this.drawQuadCurve(face, 25, -80, 15, -72, 5, -80);
    face.closePath();
    face.fillPath();

    // Iris (Detailed)
    face.fillStyle(0x3498db, 1); // Blue
    face.fillCircle(-15, -80, 6);
    face.fillCircle(15, -80, 6);

    // Pupil
    face.fillStyle(0x1a252f, 1);
    face.fillCircle(-15, -80, 3);
    face.fillCircle(15, -80, 3);

    // Eye Reflection
    face.fillStyle(0xffffff, 0.9);
    face.fillCircle(-13, -82, 2);
    face.fillCircle(17, -82, 2);

    // Nose (Dimensional)
    face.fillStyle(shadowColor, 0.8);
    face.beginPath();
    face.moveTo(0, -80);
    face.lineTo(-5, -65);
    face.lineTo(5, -65);
    face.closePath();
    face.fillPath();
    // Nostrils
    face.fillStyle(0xbf8069, 0.8);
    face.fillCircle(-3, -63, 2);
    face.fillCircle(3, -63, 2);

    // Mouth (Natural lips)
    face.fillStyle(0xbf8069, 1); // Lip color
    face.beginPath();
    this.drawQuadCurve(face, -10, -50, 0, -45, 10, -50); // Lower lip curve
    this.drawQuadCurve(face, 10, -50, 0, -52, -10, -50); // Upper lip curve
    face.closePath();
    face.fillPath();

    // Eyebrows (Expressive)
    face.lineStyle(3, 0x5d4037, 0.8);
    face.beginPath();
    // Left
    this.drawQuadCurve(face, -28, -92, -15, -96, -4, -90);
    // Right
    this.drawQuadCurve(face, 28, -92, 15, -96, 4, -90);
    face.strokePath();

    container.add([
      leftLeg,
      rightLeg,
      leftFoot,
      rightFoot,
      torso,
      neck,
      leftArm,
      rightArm,
      leftHand,
      rightHand,
      head,
      face,
    ]);

    return container;
  }

  // --- Level 3 Assets: Glitch World ---

  createGlitchTree(x, y) {
    let container = this.scene.add.container(x, y);

    // Trunk
    let trunk = this.scene.add.graphics();
    trunk.fillStyle(0x8b4513, 1);
    trunk.fillRect(-15, 0, 30, 60);

    // Leaves (Low Poly Style)
    let leaves = this.scene.add.graphics();
    leaves.fillStyle(0x228b22, 1);
    leaves.beginPath();
    leaves.moveTo(0, -80);
    leaves.lineTo(40, -20);
    leaves.lineTo(-40, -20);
    leaves.closePath();
    leaves.fillPath();

    // Second tier
    leaves.beginPath();
    leaves.moveTo(0, -50);
    leaves.lineTo(50, 10);
    leaves.lineTo(-50, 10);
    leaves.closePath();
    leaves.fillPath();

    container.add([trunk, leaves]);
    return container;
  }

  createGlitchRock(x, y) {
    let container = this.scene.add.container(x, y);

    let rock = this.scene.add.graphics();
    rock.fillStyle(0x808080, 1);

    // Low poly rock shape
    rock.beginPath();
    rock.moveTo(-40, 0);
    rock.lineTo(-20, -30);
    rock.lineTo(20, -40);
    rock.lineTo(50, 10);
    rock.lineTo(10, 30);
    rock.lineTo(-30, 20);
    rock.closePath();
    rock.fillPath();

    // Highlights for 3D look
    rock.fillStyle(0x999999, 1);
    rock.beginPath();
    rock.moveTo(-20, -30);
    rock.lineTo(20, -40);
    rock.lineTo(0, 0);
    rock.closePath();
    rock.fillPath();

    container.add(rock);
    return container;
  }
}
