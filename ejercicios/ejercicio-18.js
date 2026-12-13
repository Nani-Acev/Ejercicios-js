/**
 * EJERCICIO 18 — Intersección sin duplicados
 * Clase: https://www.aprendejavascript.dev/clase/sets-y-maps/operaciones
 * (Basado en el ejercicio de la clase)
 *
 * ENUNCIADO
 * Crea interseccion(a, b) que reciba dos arrays de números y devuelva los
 * elementos que están en ambos, sin repetir.
 *
 * EJEMPLOS
 * interseccion([1, 2, 3, 4], [3, 4, 5, 6])  // [3, 4]
 * interseccion([1, 1, 2], [1, 1])           // [1]
 * interseccion([1, 2], [3])                 // []
 *
 * EXPLICACIÓN
 * Un Set guarda valores únicos y responde has() al instante, sin recorrer nada.
 * Con un array, includes recorre todo cada vez. Convertir los arrays a Set y usar
 * .intersection() resuelve el ejercicio en una línea.
 *
 * PISTA
 * Reto extra: resuélvelo también sin .intersection(), con filter y has, y
 * explica por qué es más rápido que filter + includes con arrays grandes.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-18.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Convertí los dos arrays en Sets para eliminar duplicados y comprobar pertenencia
 * rápidamente. Después recorrí uno y conservé solo los elementos presentes en el otro.
 */

function interseccion(a, b) {
  const conjuntoA = new Set(a)
  const conjuntoB = new Set(b)
  const resultado = []

  for (const elemento of conjuntoA) {
    if (conjuntoB.has(elemento)) {
      resultado.push(elemento)
    }
  }

  return resultado
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { interseccion }
