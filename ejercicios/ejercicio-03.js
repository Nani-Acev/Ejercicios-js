/**
 * EJERCICIO 3 — Contar dígitos
 * Clase: https://www.aprendejavascript.dev/clase/estructuras-de-control/bucles-con-while
 * (Inspirado en la clase)
 *
 * ENUNCIADO
 * Crea contarDigitos(n) que devuelva cuántos dígitos tiene un entero,
 * SIN convertirlo a string.
 *
 * EJEMPLOS
 * contarDigitos(12345)  // 5
 * contarDigitos(-907)   // 3
 * contarDigitos(0)      // 1
 *
 * EXPLICACIÓN
 * Dividir entre 10 y quedarse con la parte entera "borra" el último dígito.
 * Repite con while mientras el número sea mayor que 0 y cuenta las vueltas. No sabes
 * de antemano cuántas vueltas darás, por eso es while y no for.
 *
 * PISTA
 * Usa Math.abs para los negativos y Math.floor(n / 10). El 0 es un caso
 * especial: piénsalo con do...while.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-03.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 *
 */

function contarDigitos(n) {
  // tu código aquí
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { contarDigitos }
