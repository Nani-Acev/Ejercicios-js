/**
 * EJERCICIO 15 — Búsqueda binaria
 * Clase: https://www.aprendejavascript.dev/clase/arrays/algoritmos
 * (Inspirado en la clase)
 *
 * ENUNCIADO
 * Crea busquedaBinaria(numeros, objetivo) que reciba un array ordenado de menor
 * a mayor y devuelva el índice del objetivo, o -1 si no está.
 * No uses indexOf, includes, find ni findIndex.
 *
 * EJEMPLOS
 * busquedaBinaria([1, 3, 5, 7, 9, 11], 7)  // 3
 * busquedaBinaria([1, 3, 5, 7, 9, 11], 4)  // -1
 * busquedaBinaria([], 5)                   // -1
 *
 * EXPLICACIÓN
 * Mira el elemento del medio. Si es el objetivo, terminaste; si es mayor,
 * descarta la mitad derecha; si es menor, la izquierda. Cada vuelta parte el problema
 * en dos, por eso es O(log n): en un array de 1.000.000 de elementos necesita unas 20
 * comparaciones, frente al millón de una búsqueda lineal. Solo funciona si el array
 * está ordenado.
 *
 * PISTA
 * Usa dos variables, inicio y fin, y un while (inicio <= fin). Cuenta las
 * vueltas con un console.log para comprobar que son pocas.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-15.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 *
 */

function busquedaBinaria(numeros, objetivo) {
  // tu código aquí
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { busquedaBinaria }
