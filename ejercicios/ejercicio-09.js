/**
 * EJERCICIO 9 — Suma de números pares
 * Clase: https://www.aprendejavascript.dev/clase/arrays/iteracion
 * (Basado en el ejercicio de la clase)
 *
 * ENUNCIADO
 * Crea sumarPares(numeros) que recorra la lista y devuelva la suma de los
 * números pares.
 *
 * EJEMPLOS
 * sumarPares([1, 2, 3, 4, 5, 6])  // 12
 * sumarPares([1, 3, 5])           // 0
 * sumarPares([])                  // 0
 * sumarPares([-2, 3])             // -2
 *
 * EXPLICACIÓN
 * Es el patrón acumulador: una variable que empieza en 0 y crece en cada vuelta
 * si se cumple la condición. Resuélvelo primero con for...of y luego con
 * filter + reduce; compara cuál se lee mejor.
 *
 * PISTA
 * ¿Qué devuelve tu función si el array está vacío? Debe ser 0, no undefined.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-09.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Inicié un acumulador en cero y recorrí el array con for...of. Cada número
 * divisible exactamente por 2 se sumó al acumulador.
 */

function sumarPares(numeros) {
  let suma = 0

  for (const numero of numeros) {
    if (numero % 2 === 0) {
      suma += numero
    }
  }

  return suma
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { sumarPares }
