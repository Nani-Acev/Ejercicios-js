/**
 * EJERCICIO 8 — Procesar pedido
 * Clase: https://www.aprendejavascript.dev/clase/arrays/metodos
 * (Basado en el ejercicio de la clase)
 *
 * ENUNCIADO
 * Un restaurante recibe pedidos como arrays cuyo primer elemento es el nombre
 * del cliente. Crea procesarPedido(pedido) que:
 *   1. Quite el primer elemento (el nombre del cliente).
 *   2. Agregue "bebida" al inicio, como promoción.
 *   3. Agregue el nombre del cliente al final.
 *   4. Devuelva el array modificado.
 *
 * EJEMPLOS
 * procesarPedido(["Ana", "pizza", "ensalada"])  // ["bebida", "pizza", "ensalada", "Ana"]
 * procesarPedido(["Luis", "sopa"])              // ["bebida", "sopa", "Luis"]
 *
 * EXPLICACIÓN
 * Practica los cuatro métodos que trabajan en los extremos del array:
 * shift (quita al inicio), unshift (agrega al inicio), pop (quita al final) y push
 * (agrega al final). Fíjate en qué devuelve cada uno: shift devuelve el elemento
 * quitado, y eso es justo el nombre que necesitas guardar.
 *
 * PISTA
 * Estos métodos modifican el array original. Pregúntate si eso es un problema.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-08.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Primero extraje el nombre con shift y lo guardé. Luego puse "bebida" al
 * inicio con unshift y añadí el nombre al final con push.
 */

function procesarPedido(pedido) {
  const nombreCliente = pedido.shift()
  pedido.unshift('bebida')
  pedido.push(nombreCliente)
  return pedido
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { procesarPedido }
