/**
 * EJERCICIO 4 — Nombre del día
 * Clase: https://www.aprendejavascript.dev/clase/estructuras-de-control/switch
 * (Inspirado en la clase)
 *
 * ENUNCIADO
 * Crea nombreDia(numero) que reciba un número del 1 al 7 y devuelva el día
 * (1 = "lunes"). Cualquier otro valor devuelve "inválido". Usa switch.
 *
 * EJEMPLOS
 * nombreDia(1)  // "lunes"
 * nombreDia(7)  // "domingo"
 * nombreDia(9)  // "inválido"
 *
 * EXPLICACIÓN
 * switch compara un valor contra varios casos fijos, con igualdad estricta.
 * Cada case necesita su return o break; si no, la ejecución "cae" al siguiente caso.
 * default cubre lo inválido.
 *
 * PISTA
 * nombreDia("1") debe dar "inválido", porque switch usa ===.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-04.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 *
 */

function nombreDia(numero) {
  // tu código aquí
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { nombreDia }
