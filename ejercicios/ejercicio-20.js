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
 * Para contar, recorrí las palabras y sumé una unidad al valor actual del Map.
 * Para buscar la más repetida, recorrí el Map manteniendo la primera palabra
 * encontrada; solo la reemplazaba si aparecía una frecuencia estrictamente mayor.
 */

function contarPalabras(texto) {
  const frecuencias = new Map()
  const palabras = texto.trim() === '' ? [] : texto.trim().split(/\s+/)

  for (const palabra of palabras) {
    frecuencias.set(palabra, (frecuencias.get(palabra) ?? 0) + 1)
  }

  return frecuencias
}

function masRepetida(texto) {
  const frecuencias = contarPalabras(texto)
  let palabraMasRepetida = null
  let mayorFrecuencia = 0

  for (const [palabra, frecuencia] of frecuencias) {
    if (frecuencia > mayorFrecuencia) {
      palabraMasRepetida = palabra
      mayorFrecuencia = frecuencia
    }
  }

  return palabraMasRepetida === null ? ['', 0] : [palabraMasRepetida, mayorFrecuencia]
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { contarPalabras, masRepetida }
