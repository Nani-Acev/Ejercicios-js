/**
 * EJERCICIO 2 — FizzBuzz
 * Clase: https://www.aprendejavascript.dev/clase/estructuras-de-control/bucles-con-for
 * (Inspirado en la clase)
 *
 * ENUNCIADO
 * Crea fizzBuzz(n) que devuelva un array del 1 al n. Los múltiplos de 3 se
 * cambian por "Fizz", los de 5 por "Buzz" y los de ambos por "FizzBuzz".
 *
 * EJEMPLOS
 * fizzBuzz(5)   // [1, 2, "Fizz", 4, "Buzz"]
 * fizzBuzz(15)  // el último elemento es "FizzBuzz"
 *
 * EXPLICACIÓN
 * Un for de 1 a n con condiciones dentro. El orden importa: si preguntas
 * primero por 3, nunca llegarás a "FizzBuzz". Revisa el caso más específico primero.
 *
 * PISTA
 * Un número es múltiplo de 3 y de 5 a la vez si es múltiplo de 15.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-02.test.js
 *
 * CÓMO LO RESOLVÍ:
 * Recorrí los números desde 1 hasta n con un bucle. Para cada número,
 * comprobé primero si era múltiplo de 3 y de 5; luego si era múltiplo solo
 * de uno de ellos. Si no cumplía ninguna condición, agregué el número al array.
 */

function fizzBuzz(n) {
  const resultado = []

  for (let numero = 1; numero <= n; numero++) {
    if (numero % 15 === 0) {
      resultado.push('FizzBuzz')
    } else if (numero % 3 === 0) {
      resultado.push('Fizz')
    } else if (numero % 5 === 0) {
      resultado.push('Buzz')
    } else {
      resultado.push(numero)
    }
  }

  return resultado
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { fizzBuzz }
