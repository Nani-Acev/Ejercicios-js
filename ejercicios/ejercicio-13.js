/**
 * EJERCICIO 13 — Palabras más largas que una posición
 * Clase: https://www.aprendejavascript.dev/clase/arrays/transformacion
 * (Basado en el ejercicio de la clase)
 *
 * ENUNCIADO
 * Crea filtrarPorIndice(palabras, palabra). Primero busca la posición de
 * palabra dentro de palabras. Después devuelve las palabras cuya longitud sea MAYOR
 * que esa posición. palabra siempre está en la lista.
 *
 * EJEMPLOS
 * filtrarPorIndice(["hola", "a", "programar", "js", "sol"], "js")
 * // ["hola", "programar"]   (posición 3: solo pasan las de más de 3 letras)
 * filtrarPorIndice(["sol", "luna"], "sol")
 * // ["sol", "luna"]         (posición 0)
 *
 * EXPLICACIÓN
 * El problema se divide en dos pasos encadenados: indexOf encuentra la posición
 * y filter se queda con lo que cumple la condición. Guardar el índice en una variable
 * antes de filtrar evita buscarlo una vez por cada palabra.
 *
 * PISTA
 * Compara palabra.length > indice, no >=.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-13.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Busqué primero la posición de la palabra con indexOf y la guardé. Después
 * filtré las palabras cuya longitud fuera estrictamente mayor que esa posición.
 */

function filtrarPorIndice(palabras, palabra) {
  const indice = palabras.indexOf(palabra)
  return palabras.filter(palabraActual => palabraActual.length > indice)
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { filtrarPorIndice }
