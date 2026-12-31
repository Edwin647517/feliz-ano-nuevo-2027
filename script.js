
const portada = document.getElementById("portada");
const mensaje = document.getElementById("mensaje");
const final = document.getElementById("final");

const abrirRegalo = document.getElementById("abrirRegalo");
const continuar = document.getElementById("continuar");
const musicaFondo = document.getElementById("musicaFondo");

// PRIMERA PANTALLA
abrirRegalo.addEventListener("click", () => {

    // INICIAR MÚSICA
    musicaFondo.volume = 0.5;
    musicaFondo.play();

    // MOSTRAR EL MENSAJE
    portada.classList.add("oculto");
    mensaje.classList.remove("oculto");

    window.scrollTo({ top: 0, behavior: "smooth" });
});

// SEGUNDA PANTALLA
continuar.addEventListener("click", () => {

    mensaje.classList.add("oculto");
    final.classList.remove("oculto");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// FUEGOS ARTIFICIALES

const canvas = document.getElementById("fuegosArtificiales");
const ctx = canvas.getContext("2d");

let particulas = [];

function ajustarCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

ajustarCanvas();

window.addEventListener("resize", ajustarCanvas);

class Particula {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;

        const angulo = Math.random() * Math.PI * 2;
        const velocidad = Math.random() * 5 + 2;

        this.velocidadX = Math.cos(angulo) * velocidad;
        this.velocidadY = Math.sin(angulo) * velocidad;

        this.vida = 100;
        this.tamano = Math.random() * 3 + 1;
    }

    actualizar() {
        this.x += this.velocidadX;
        this.y += this.velocidadY;

        this.velocidadY += 0.035;

        this.velocidadX *= 0.985;
        this.velocidadY *= 0.985;

        this.vida -= 1.5;
    }

    dibujar() {
        ctx.globalAlpha = Math.max(0, this.vida / 100);
        ctx.fillStyle = this.color;

        ctx.beginPath();
        ctx.arc(
            this.x,
            this.y,
            this.tamano,
            0,
            Math.PI * 2
        );

        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

function explotar(x, y) {
    const colores = [
        "#FFD700",
        "#FFA500",
        "#FFFFFF",
        "#FF69B4",
        "#F5DEB3"
    ];

    const color = colores[
        Math.floor(Math.random() * colores.length)
    ];

    for (let i = 0; i < 75; i++) {
        particulas.push(
            new Particula(x, y, color)
        );
    }
}

function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particulas.forEach((particula, indice) => {
        particula.actualizar();
        particula.dibujar();

        if (particula.vida <= 0) {
            particulas.splice(indice, 1);
        }
    });

    requestAnimationFrame(animar);
}

animar();

// Celebración automática en la pantalla final
let intervaloFuegos;

continuar.addEventListener("click", () => {

    clearInterval(intervaloFuegos);

    intervaloFuegos = setInterval(() => {

        const x = Math.random() * canvas.width;
        const y = Math.random() * (canvas.height * 0.65);

        explotar(x, y);

    }, 650);

});
