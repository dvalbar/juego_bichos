// Representa a un único bicho volador. Cada bicho conoce el juego al que pertenece para poder avisarle.
export class Bicho {

  // Propiedades
  #id;
  #tamanio;
  #velocidad;
  #altura;
  #puntos;
  #vivo;

  // Constructor
  constructor(id, tamanio, velocidad, altura) {
    this.#id = id;

    if (tamanio < 20 || tamanio > 200) {
      this.#tamanio = 100;
    }
    else {
      this.#tamanio = tamanio;
    }

    if (velocidad <= 0 || velocidad >= 50) {
      this.#velocidad = 5;
    }
    else {
      this.#velocidad = velocidad;
    }

    this.#altura = altura;

    this.#puntos = Math.round((velocidad * 100) / tamaño); // Mientras más pequeño y rápido sea, más puntuación vale

    this.#vivo = true;
  }

  mostrar() {

  }

}
