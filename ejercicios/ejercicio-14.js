/**
 * EJERCICIO 14 — El libro más corto y el más largo
 * Clase: https://www.aprendejavascript.dev/clase/arrays/algoritmos
 * (Basado en el ejercicio de la clase)
 *
 * ENUNCIADO
 * Una biblioteca guarda el número de páginas de cada libro en un array sin
 * ordenar. No hay dos libros con las mismas páginas. Crea indicesMinMax(paginas) que
 * devuelva [índice del libro con menos páginas, índice del libro con más páginas].
 *
 * EJEMPLOS
 * indicesMinMax([320, 120, 560, 90, 400])  // [3, 2]
 * indicesMinMax([50, 10])                  // [1, 0]
 *
 * EXPLICACIÓN
 * Es el algoritmo de búsqueda del máximo de la clase, aplicado dos veces a la
 * vez. Supón que el primer libro es el mínimo y el máximo; recorre el resto y
 * actualiza cada índice cuando encuentres un valor menor o mayor. Es O(n): una sola
 * pasada, sin ordenar.
 *
 * PISTA
 * Guarda índices, no valores. Si ordenas el array pierdes las posiciones
 * originales.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-14.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Comencé suponiendo que el primer elemento era el mínimo y el máximo.
 * En una sola pasada actualicé sus índices siempre que encontrara una página
 * menor o mayor.
 */

function indicesMinMax(paginas) {
  if (paginas.length === 0) {
    return [-1, -1]
  }

  let indiceMinimo = 0
  let indiceMaximo = 0

  for (let i = 1; i < paginas.length; i++) {
    if (paginas[i] < paginas[indiceMinimo]) {
      indiceMinimo = i
    }
    if (paginas[i] > paginas[indiceMaximo]) {
      indiceMaximo = i
    }
  }

  return [indiceMinimo, indiceMaximo]
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { indicesMinMax }
