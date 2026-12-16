import { createNode } from "./utils.js"; // Importar función createNode() para crear nodos

/**
 * Clase Bicho
 *
 * Representa a un único bicho volador. Cada bicho conoce el juego al que pertenece para poder avisarle
 */
export class Bicho {
  // Propiedades
  #id;
  #tamanio;
  #velocidad;
  #altura;
  #puntos;
  #vivo;
  #imagen;
  #intervalo;
  #juego;
  #posicion;
  #alasArriba = true;
  #contador = 0;

  // Constructor
  constructor(id, tamanio, velocidad, juego) {
    this.#id = id;

    if (tamanio < 20 || tamanio > 200) {
      this.#tamanio = 100;
    } else {
      this.#tamanio = tamanio;
    }

    if (velocidad <= 0 || velocidad > 50) {
      this.#velocidad = 5;
    } else {
      this.#velocidad = velocidad;
    }

    this.#altura = Math.floor(Math.random() * (this.calcularEspacioDisponible() - this.#tamanio));

    this.#puntos = Math.round((this.#velocidad * 100) / this.#tamanio); // Mientras más pequeño y rápido sea, más puntuación vale
    this.#vivo = true;

    this.#juego = juego;

    this.#posicion = -this.#tamanio - Math.random() * 200;
  }

  get puntos() {
    return this.#puntos;
  }

  /**
   * Método que calcula el espacio donde deben aparecer los bichos
   */
  calcularEspacioDisponible() {
    let zonaBichos = document.getElementById("bichos");
    let alturaZonaBichos = zonaBichos.clientHeight;

    return alturaZonaBichos;
  }

  /**
   * Método que muestra la imagen del bicho en la pantalla
   */
  mostrar(contenedor) {
    // Crear imagen
    this.#imagen = createNode("img", "", "", "", [
      { src: "./assets/img/bicho_1.png" },
      { height: this.#tamanio },
      { width: this.#tamanio },
    ]);

    // Colocarlas
    this.#imagen.style.left = `${this.#posicion}px`;
    this.#imagen.style.top = `${this.#altura}px`;

    // Añadir clase bicho
    this.#imagen.classList.add("bicho");

    // Añadir al section de bichos
    contenedor.appendChild(this.#imagen);

    this.#imagen.addEventListener("click", () => {
      this.morir();
    });

    this.volar();
  }

  /**
   * Método que hace volar hacia delante al bicho
   */
  volar() {
    this.#intervalo = setInterval(() => {
      this.#posicion += this.#velocidad;
      this.#imagen.style.left = `${this.#posicion}px`;

      // ¿Se ha salido por la derecha?
      if (this.#posicion > this.#imagen.parentElement.clientWidth) {
        this.detener();
        this.#juego.bichoEscapado(this);
        // alert("Has perdido");
      }

      this.#contador++;
      if (this.#contador % 4 === 0) {
        this.#alasArriba = !this.#alasArriba;
        this.#imagen.src = this.#alasArriba ? "./assets/img/bicho_1.png" : "./assets/img/bicho_2.png";
      }
    }, 50);
  }

  /**
   * Método que mata al bicho
   */
  morir() {
    // Si NO está vivo
    if (!this.#vivo || this.#juego.estado !== "jugando") {
      return;
    }

    // Marcar como muerto
    this.#vivo = false;

    // Parar el movimiento
    this.detener();

    // Cambiar el src a la explosión
    this.#imagen.src = "./assets/img/boom-explosion.gif";

    // Crear el audio y reproducirlo
    new Audio("./assets/audio/explosion.mp3").play(); // Sonido de la explosión

    // LLamar a bichoMuerto()
    this.#juego.bichoMuerto(this);

    // Eliminar pasados 600 ms (el enunciado pone 300 ms)
    setTimeout(() => {
      this.eliminar();
    }, 600);
  }

  /**
   * Método que detiene al bicho
   */
  detener() {
    clearInterval(this.#intervalo);
  }

  /**
   * Método que elimina al bicho
   */
  eliminar() {
    this.detener();
    this.#imagen.remove();
  }
}
