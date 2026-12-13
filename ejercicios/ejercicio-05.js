/**
 * EJERCICIO 5 — Calculadora con funciones flecha
 * Clase: https://www.aprendejavascript.dev/clase/funciones/flecha
 * (Inspirado en la clase)
 *
 * ENUNCIADO
 * Crea las funciones flecha sumar, restar, multiplicar y dividir, y una
 * función operar(a, b, operador) que use la correcta según el operador
 * ("+", "-", "*", "/"). Dividir entre 0 o un operador desconocido devuelve null.
 *
 * EJEMPLOS
 * operar(6, 3, "*")  // 18
 * operar(6, 0, "/")  // null
 * operar(6, 3, "%")  // null
 *
 * EXPLICACIÓN
 * Las funciones flecha de una línea devuelven el resultado sin escribir return.
 * Separar cada operación en su función hace que operar solo decida cuál llamar.
 *
 * PISTA
 * Puedes guardar las funciones en un objeto ({ "+": sumar, ... }) y buscar
 * por el operador en vez de usar if.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-05.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Definí las cuatro operaciones con funciones flecha y las conecté a operar
 * mediante un objeto. Así validé primero el operador y la división entre cero,
 * y después llamé a la operación correspondiente.
 */

const sumar = (a, b) => {
  return a + b
}

const restar = (a, b) => {
  return a - b
}

const multiplicar = (a, b) => {
  return a * b
}

const dividir = (a, b) => {
  return b === 0 ? null : a / b
}

function operar(a, b, operador) {
  const operaciones = {
    '+': sumar,
    '-': restar,
    '*': multiplicar,
    '/': dividir
  }

  const operacion = operaciones[operador]
  if (!operacion || (operador === '/' && b === 0)) {
    return null
  }

  return operacion(a, b)
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { sumar, restar, multiplicar, dividir, operar }
