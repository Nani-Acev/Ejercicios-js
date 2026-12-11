/**
 * EJERCICIO 20 — Frecuencia de palabras
 * Clase: https://www.aprendejavascript.dev/clase/sets-y-maps/map
 * (Inspirado en la clase)
 *
 * ENUNCIADO
 * Crea contarPalabras(texto) que devuelva un Map con cada palabra y las veces
 * que aparece. Después crea masRepetida(texto) que devuelva [palabra, veces] de la
 * más frecuente (si hay empate, la que apareció primero).
 *
 * EJEMPLOS
 * contarPalabras("el sol y el mar y el cielo")
 * // Map { 'el' => 3, 'sol' => 1, 'y' => 2, 'mar' => 1, 'cielo' => 1 }
 * masRepetida("el sol y el mar y el cielo")  // ['el', 3]
 *
 * EXPLICACIÓN
 * Un Map es un diccionario clave -> valor. Recorre las palabras y, por cada una,
 * suma 1 a lo que ya tenía (o pon 1 si es nueva). Para la más repetida, reutiliza la
 * idea del ejercicio 14: recorre el Map guardando la mejor hasta ahora.
 *
 * PISTA
 * map.get(palabra) ?? 0 te da 0 cuando la palabra aún no está. Separa las
 * palabras con split(" ").
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-20.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 *
 */

function contarPalabras(texto) {
  // tu código aquí
}

function masRepetida(texto) {
  // tu código aquí
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { contarPalabras, masRepetida }
