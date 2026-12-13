/**
 * EJERCICIO 10 — Contador privado
 * Clase: https://www.aprendejavascript.dev/clase/funciones/closures
 * (Inspirado en la clase)
 *
 * ENUNCIADO
 * Crea crearContador() que devuelva un objeto con tres métodos:
 * incrementar(), decrementar() y valor(). La cuenta empieza en 0 y no debe poder
 * leerse ni modificarse desde fuera.
 *
 * EJEMPLOS
 * const c = crearContador()
 * c.incrementar()
 * c.incrementar()
 * c.decrementar()
 * c.valor()    // 1
 * c.cuenta     // undefined
 *
 * EXPLICACIÓN
 * Un closure es una función que recuerda las variables del lugar donde se creó,
 * aunque esa función externa ya terminó. Si la cuenta vive como variable dentro de
 * crearContador, solo los tres métodos pueden tocarla: así se crean datos privados
 * en JavaScript sin clases.
 *
 * PISTA
 * Crea dos contadores y comprueba que no comparten la cuenta.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-10.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Creé una variable cuenta dentro de crearContador y devolví solo métodos
 * que la modifican o la leen. Gracias al closure, cada contador conserva su
 * propia cuenta privada.
 */

function crearContador() {
  let cuenta = 0

  return {
    incrementar() {
      cuenta++
    },
    decrementar() {
      cuenta--
    },
    valor() {
      return cuenta
    }
  }
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { crearContador }
