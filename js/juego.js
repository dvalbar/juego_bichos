import { Bicho } from "./bicho.js"; // Importar clase Bicho

// Array con los datos de los niveles
const NIVELES = [
  { bichos: 3, tamMin: 90, tamMax: 120, velMin: 3, velMax: 5 }, // Nivel 1
  { bichos: 5, tamMin: 75, tamMax: 105, velMin: 4, velMax: 7 }, // Nivel 2
  { bichos: 7, tamMin: 60, tamMax: 90, velMin: 6, velMax: 9 }, // Nivel 3
  { bichos: 9, tamMin: 45, tamMax: 75, velMin: 7, velMax: 11 }, // Nivel 4
  { bichos: 12, tamMin: 30, tamMax: 60, velMin: 9, velMax: 14 }, // Nivel 5
];

/**
 * Clase Juego
 *
 * Controla la partida: niveles, lista de bichos, puntos, mensajes y
 * fin de partida. Solo debe existir una instancia, creada en main.js
 */
export class Juego {
  // Propiedades
  #bichos = [];
  #puntos = 0;
  #nivel = 0;
  #estado = "menu";
  #zonaBichos;
  #puntuacionActual;
  #nivelActual;
  #bichosVivos;
  #mensaje;
  #botonesNiveles;

  /**
   * Constructor
   */
  constructor() {
    this.#zonaBichos = document.getElementById("bichos");

    this.#puntuacionActual = document.getElementById("lPuntos");

    this.#nivelActual = document.getElementById("lNivel");

    this.#bichosVivos = document.getElementById("lVivos");

    this.#mensaje = document.getElementById("lMensaje");

    this.#botonesNiveles = document.querySelectorAll("button");
  }

  // Setter's
  set puntos(valor) {
    this.#puntos = valor;
    this.#puntuacionActual.textContent = valor;
  }

  set mensaje(texto) {
    this.#mensaje.textContent = texto;
  }

  // Getter's
  get puntos() {
    return this.#puntos;
  }

  get estado() {
    return this.#estado;
  }

  /**
   * Función que devuelve un número aleatorio entre un rango de dos números
   * @param {int} min Valor minimo
   * @param {int} max Valor máximo
   *
   * @returns Un número aleatorio
   */
  aleatorio(min, max) {
    return Math.round(Math.random() * (max - min) + min);
  }

  /**
   * iniciar():
   * Asigna con addEventListener el clic de los 5 botones de nivel y
   * muestra el mensaje "SELECCIONA UN NIVEL".
   */
  iniciar() {
    this.#botonesNiveles.forEach((boton, indice) => {
      boton.addEventListener("click", () => {
        this.seleccionarNivel(indice + 1);
      });
    });

    // Usar set mensaje("mensaje")
    this.mensaje = "SELECCIONA UN NIVEL";
  }

  /**
   * seleccionarNivel(n):
   * Elimina los bichos que hubiera, pone el estado en jugando, resalta el
   * botón del nivel (clase activo), actualiza el marcador y crea los bichos de ese nivel.
   */
  seleccionarNivel(n) {
    // Vaciar los bichos
    this.limpiar();

    // Si no vengo de ganar, los puntos vuelven a 0
    if (this.#estado !== "ganado") {
      this.puntos = 0;
    }

    // Poner el estado en "jugando".
    this.#estado = "jugando";

    // Guardar los datos del nivel elegido en una variable config
    const config = NIVELES[n - 1];

    // Guardar n en la propiedad #nivel
    this.#nivel = n;

    // Escribir n en el span del nivel, que lo tienes guardado en #nivelActual
    this.#nivelActual.innerText = n;

    // Quitar la clase activo a todos los botones, para que no se queden varios marcados
    this.#botonesNiveles.forEach((boton, indice) => {
      boton.className = "";
    });

    // Ponérsela solo al del nivel n
    this.#botonesNiveles[n - 1].className = "activo";

    for (let i = 0; i < config.bichos; i++) {
      // Tamaño al azar
      const tamanio = this.aleatorio(config.tamMin, config.tamMax);

      // Velocidad al azar
      const velocidad = this.aleatorio(config.velMin, config.velMax);

      // Crear el bicho con new
      const bicho = new Bicho(i + 1, tamanio, velocidad, this);

      // Guardarlo en la lista y mostrarlo
      this.#bichos.push(bicho);

      bicho.mostrar(this.#zonaBichos);
    }

    this.#bichosVivos.innerText = this.#bichos.length;
  }

  /**
   * bichoMuerto(bicho):
   * Suma los puntos del bicho, actualiza el contador de bichos vivos y comprueba si el nivel está superado.
   */
  bichoMuerto(bicho) {
    this.puntos += bicho.puntos; // Sumar puntos
    this.#bichos = this.#bichos.filter((b) => b !== bicho); // Quitar al bicho muerto
    // Escribir cuántos quedan
    this.#bichosVivos.innerText = this.#bichos.length;

    if (this.#bichos.length === 0) {
      // Cambiar el estado a "ganado"
      this.#estado = "ganado";

      // Mostrar el mensaje al pasar el nivel
      if (this.#nivel === 5) {
        this.mensaje = `¡HAS GANADO EL JUEGO!`;
      } else {
        this.mensaje = `¡NIVEL ${this.#nivel} SUPERADO!`;
      }

      // Reproducir el sonido de victoria
      new Audio("./assets/audio/victoria.mp3").play(); // Sonido de victoria
    }
  }

  /**
   * bichoEscapado(bicho):
   * Termina la partida (Game Over), muestra el mensaje con los puntos
   * obtenidos, reproduce game-over-arcade.wav y detiene todos los bichos.
   */
  bichoEscapado(bicho) {
    // Cambiar el estado a "perdido"
    this.#estado = "perdido";

    // Mostrar "GAME OVER" con los puntos
    this.mensaje = `GAME OVER - PUNTOS: ${this.#puntos}`;

    // Reproducir el sonido de derrota
    new Audio("./assets/audio/game_over.mp3").play(); // Sonido de Game Over

    // Detener todos los bichos
    this.limpiar();
  }

  /**
   * limpiar():
   * Para y elimina del DOM todos los bichos y vacía la lista.
   */
  limpiar() {
    for (const bicho of this.#bichos) {
      bicho.eliminar();
    }

    this.#bichos = [];
  }
}
