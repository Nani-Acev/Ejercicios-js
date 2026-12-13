/**
 * EJERCICIO 11 — ¿Todas terminan en "a"?
 * Clase: https://www.aprendejavascript.dev/clase/arrays/buscar
 * (Basado en el ejercicio de la clase)
 *
 * ENUNCIADO
 * Crea todasTerminanEnA(palabras) que devuelva true si todas las palabras
 * terminan en la letra "a", y false si al menos una no.
 *
 * EJEMPLOS
 * todasTerminanEnA(["casa", "mesa", "silla"])  // true
 * todasTerminanEnA(["casa", "perro", "mesa"])  // false
 * todasTerminanEnA([])                         // true
 *
 * EXPLICACIÓN
 * every revisa los elementos uno a uno y se detiene en el primero que no cumple;
 * no hace falta recorrer todo. Con un array vacío devuelve true porque no hay ningún
 * elemento que incumpla.
 *
 * PISTA
 * Usa el método de string endsWith("a"). Después intenta resolverlo con un
 * for y un return false anticipado.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-11.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Usé every para comprobar que todas las palabras cumplieran endsWith("a").
 * Con un array vacío every devuelve true, como exige el enunciado.
 */

function todasTerminanEnA(palabras) {
  return palabras.every(palabra => palabra.endsWith('a'))
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { todasTerminanEnA }
