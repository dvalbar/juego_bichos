import { Juego } from "./juego.js"; // Clase Juego

// Al cargar la página aparece el fondo de tu juego, el marcador arriba y
// cinco botones de nivel. El juego no empieza hasta que el jugador pulsa un nivel.

const partidaActual = new Juego();

partidaActual.iniciar();