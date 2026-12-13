/**
 * EJERCICIO 16 — Encontrar "JavaScript" en una matriz
 * Clase: https://www.aprendejavascript.dev/clase/arrays/matrices
 * (Basado en el ejercicio de la clase)
 *
 * ENUNCIADO
 * Crea findJavaScript(matriz) que reciba un array de arrays de strings y
 * devuelva la posición de "JavaScript" como [fila, columna]. Si no está, devuelve
 * [-1, -1].
 *
 * EJEMPLOS
 * findJavaScript([
 *   ['HTML', 'CSS', 'JavaScript'],
 *   ['Java', 'C++', 'Python'],
 *   ['Ruby', 'Go', 'Swift']
 * ])                                    // [0, 2]
 * findJavaScript([['PHP'], ['Rust']])  // [-1, -1]
 *
 * EXPLICACIÓN
 * Una matriz se recorre con dos bucles anidados: el externo avanza por filas (i)
 * y el interno por columnas (j). En cuanto encuentres la palabra, devuelve [i, j] y la
 * función termina sin seguir buscando.
 *
 * PISTA
 * El return [-1, -1] va después de los dos bucles, no dentro.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-16.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Recorrí primero las filas y dentro de cada fila sus columnas. Al encontrar
 * la coincidencia exacta devolví [fila, columna]; si terminaron todos los bucles,
 * devolví [-1, -1].
 */

function findJavaScript(matriz) {
  for (let fila = 0; fila < matriz.length; fila++) {
    for (let columna = 0; columna < matriz[fila].length; columna++) {
      if (matriz[fila][columna] === 'JavaScript') {
        return [fila, columna]
      }
    }
  }

  return [-1, -1]
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { findJavaScript }
