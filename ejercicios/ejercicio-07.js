/**
 * EJERCICIO 7 — Fibonacci
 * Clase: https://www.aprendejavascript.dev/clase/funciones/recursividad
 * (Basado en el ejercicio de la clase)
 *
 * ENUNCIADO
 * Crea una función RECURSIVA fibonacci(n) que devuelva el número de Fibonacci
 * en la posición n. La serie empieza en 0 y 1, y cada número es la suma de los dos
 * anteriores: 0, 1, 1, 2, 3, 5, 8...
 *
 * EJEMPLOS
 * fibonacci(0)  // 0
 * fibonacci(1)  // 1
 * fibonacci(6)  // 8
 *
 * EXPLICACIÓN
 * Aquí hay dos casos base (posición 0 y 1) y cada llamada genera dos llamadas
 * más. Prueba fibonacci(40) y mide cuánto tarda: se repiten los mismos cálculos
 * miles de veces.
 *
 * PISTA
 * Reto extra: guarda los resultados ya calculados en un objeto (memoización)
 * y compara el tiempo con fibonacci(40).
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-07.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Definí los casos base para las posiciones 0 y 1. En los demás casos,
 * descompuse n en las dos posiciones anteriores y sumé sus resultados.
 */

function fibonacci(n) {
  if (n <= 0) {
    return 0
  }
  if (n === 1) {
    return 1
  }

  return fibonacci(n - 1) + fibonacci(n - 2)
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { fibonacci }
