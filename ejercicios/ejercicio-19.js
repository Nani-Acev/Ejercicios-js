/**
 * EJERCICIO 19 — Palíndromo
 * Clase: https://www.aprendejavascript.dev/clase/tipos-de-datos-primitivos/string
 * (Inspirado en la clase)
 *
 * ENUNCIADO
 * Crea esPalindromo(texto) que devuelva true si el texto se lee igual al
 * derecho y al revés, ignorando espacios y mayúsculas.
 *
 * EJEMPLOS
 * esPalindromo("Anita lava la tina")  // true
 * esPalindromo("Reconocer")           // true
 * esPalindromo("JavaScript")          // false
 *
 * EXPLICACIÓN
 * Primero normaliza el texto (toLowerCase y quitar espacios con replaceAll).
 * Luego hay dos caminos: invertirlo (split, reverse, join) y comparar, o usar dos
 * punteros, uno al inicio y otro al final, que avanzan hacia el centro. El segundo no
 * crea strings nuevos y se detiene en la primera diferencia.
 *
 * PISTA
 * Los strings son inmutables: cada método devuelve un string nuevo, no cambia
 * el original.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-19.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Normalicé el texto a minúsculas y eliminé todos los espacios. Después usé dos
 * punteros desde los extremos y los fui acercando hasta encontrar una diferencia
 * o llegar al centro.
 */

function esPalindromo(texto) {
  const normalizado = texto.toLowerCase().replace(/\s/g, '')
  let izquierda = 0
  let derecha = normalizado.length - 1

  while (izquierda < derecha) {
    if (normalizado[izquierda] !== normalizado[derecha]) {
      return false
    }
    izquierda++
    derecha--
  }

  return true
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { esPalindromo }
