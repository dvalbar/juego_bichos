// Controla la partida: niveles, lista de bichos, puntos, mensajes y
// fin de partida. Solo debe existir una instancia, creada en main.js.

export class Juego {
  /**
   * iniciar():
   * Asigna con addEventListener el clic de los 5 botones de nivel y
   * muestra el mensaje "SELECCIONA UN NIVEL".
   */
  iniciar() {}

  /**
   * seleccionarNivel(n):
   * Elimina los bichos que hubiera, pone el estado en jugando, resalta el
   * botón del nivel (clase activo), actualiza el marcador y crea los bichos de ese nivel.
   */
  seleccionarNivel(n) {}

  /**
   * bichoMuerto(bicho):
   * Suma los puntos del bicho, actualiza el contador de bichos vivos y comprueba si el nivel está superado.
   */
  bichoMuerto(bicho) {}

  /**
   * bichoEscapado(bicho):
   * Termina la partida (Game Over), muestra el mensaje con los puntos
   * obtenidos, reproduce game-over-arcade.wav y detiene todos los bichos.
   */
  bichoEscapado(bicho) {}

  /**
   * Comprobación de victoria: si no quedan bichos vivos, reproduce win.wav y
   * muestra "¡NIVEL X SUPERADO!" (o "¡HAS GANADO EL JUEGO!" en el nivel 5).
   */

  /**
   * limpiar():
   * Para y elimina del DOM todos los bichos y vacía la lista.
   */
  limpiar() {}

  /**
   * Setter de puntos que actualiza automáticamente #lPuntos, y setter mensaje que escribe en #lMensaje
   */
}
