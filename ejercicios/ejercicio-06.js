/**
 * EJERCICIO 6 — Suma de los primeros n números
 * Clase: https://www.aprendejavascript.dev/clase/funciones/recursividad
 * (Basado en el ejercicio de la clase)
 *
 * ENUNCIADO
 * Crea una función RECURSIVA suma(n) que devuelva la suma de los enteros
 * del 1 al n, sin bucles.
 *
 * EJEMPLOS
 * suma(3)   // 6  (1 + 2 + 3)
 * suma(10)  // 55
 * suma(0)   // 0
 *
 * EXPLICACIÓN
 * Toda recursión tiene dos partes. El caso base detiene la función (aquí,
 * n === 0). El caso recursivo reduce el problema: la suma hasta n es n más la suma
 * hasta n - 1. Sin caso base, la función se llama para siempre y da
 * "Maximum call stack size exceeded".
 *
 * PISTA
 * Escribe en papel cómo se resuelve suma(3) paso a paso antes de programar.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-06.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 *
 */

function suma(n) {
  // tu código aquí
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { suma }
