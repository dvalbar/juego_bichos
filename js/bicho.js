// Representa a un único bicho volador. Cada bicho conoce el juego al que pertenece para poder avisarle.
export class Bicho {
  #id; // Identificador único del bicho
  #tamanio; // Ancho y alto de la imagen en píxeles. Si el valor no es válido (menor de 20 o mayor de 200), se usa 100
  #velocidad; // Píxeles que avanza en cada movimiento. Si no es válida (≤ 0 o > 50), se usa 5
  #altura; // Posición vertical aleatoria, dentro de la zona visible, sin tapar el marcador ni el pie
  #puntos; // Valor del bicho. Debe valer más cuanto más pequeño y más rápido sea (por ejemplo, Math.round(velocidad * 100 / tamaño))
  #vivo; // true mientras no se le haya matado
  #imagen; // Referencias al nodo <img>
  #intervalo; // Temporizador del movimiento
  #juego; // Objeto Juego

  /**
   * Constructor:
   * Valida los datos, calcula la altura y los puntos, y sitúa al
   * bicho fuera de la pantalla por la izquierda (a distinta distancia para que
   * no entren todos a la vez).
   */
  constructor(id, tamanio, velocidad, juego) {}

  /**
   * mostrar(contenedor):
   * Crea el <img> con document.createElement, le asigna tamaño, posición y la clase
   * bicho, registra el evento de clic con addEventListener y lo añade a la zona
   * de juego. Después pone en marcha el vuelo.
   */
  mostrar(contenedor) {}

  /**
   * volar():
   * Con setInterval mueve el bicho hacia la derecha y alterna m1t.png / m2t.png. Si el
   * bicho sale por la derecha, se detiene y avisa al juego con bichoEscapado().
   */
  volar() {}

  /**
   * morir():
   * Solo actúa si el bicho está vivo y la partida está en juego. Detiene el
   * movimiento, muestra explosion01.png, reproduce explosion01.wav, avisa al juego
   * con bichoMuerto() y elimina la imagen pasados unos 300 ms.
   */
  morir() {}

  /**
   * detener() y eliminar():
   * Paran el temporizador y, en el segundo caso, quitan la imagen del DOM.
   */
  detener() {}

  eliminar() {}
}
