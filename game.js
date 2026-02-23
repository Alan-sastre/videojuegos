function isMobile() {
  return /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);
}

var config = {
  type: Phaser.AUTO,
  scale: {
    mode: Phaser.Scale.FIT,
    parent: "game",
    width: 1000,
    height: 500,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 0 },
      debug: false,
    },
  },
  render: {
    pixelArt: true,
    antialias: true,
    roundPixels: true,
    willReadFrequently: true,
  },
  scene: [Level1, Level2, Level3, EndScene],
};

// Esperar a que el DOM esté listo antes de iniciar el juego
window.addEventListener("DOMContentLoaded", () => {
  // Crear el juego
  var game = new Phaser.Game(config);

  // Manejar la orientación en móviles
  if (isMobile()) {
    const turn = document.getElementById("turn");

    function checkOrientation() {
      if (window.innerHeight > window.innerWidth) {
        if (turn) turn.style.display = "flex";
      } else {
        if (turn) turn.style.display = "none";
      }
    }

    window.addEventListener("resize", checkOrientation);
    checkOrientation();
  }
});
