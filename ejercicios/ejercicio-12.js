/**
 * EJERCICIO 12 — Ordenar por valor absoluto
 * Clase: https://www.aprendejavascript.dev/clase/arrays/ordenar
 * (Basado en el ejercicio de la clase)
 *
 * ENUNCIADO
 * Crea ordenarPorAbsoluto(numeros) que ordene de menor a mayor según el valor
 * absoluto, conservando el signo de cada número. No debe modificar el array original.
 *
 * EJEMPLOS
 * ordenarPorAbsoluto([5, -10, -2, -25, -7])  // [-2, 5, -7, -10, -25]
 * ordenarPorAbsoluto([3, -1, 2])             // [-1, 2, 3]
 *
 * EXPLICACIÓN
 * sort sin argumentos ordena como texto, así que [10, 2] queda igual. Hay que
 * pasarle una función que compare dos elementos a y b: si devuelve un número
 * negativo, a va antes. Aquí se comparan Math.abs(a) y Math.abs(b).
 *
 * PISTA
 * sort modifica el array original. Usa toSorted o una copia con [...numeros]
 * para no alterar los datos de entrada.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-12.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Hice una copia del array y ordené esa copia comparando el valor absoluto
 * de cada par de números. Así el array original quedó sin cambios.
 */

function ordenarPorAbsoluto(numeros) {
  return [...numeros].sort((a, b) => Math.abs(a) - Math.abs(b))
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { ordenarPorAbsoluto }
