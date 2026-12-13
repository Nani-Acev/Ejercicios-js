// Tests del ejercicio 8: Procesar pedido
// Ejecuta: node --test tests/ejercicio-08.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { procesarPedido } = require('../ejercicios/ejercicio-08.js')

test('pedido con dos platos', () => {
  assert.deepEqual(procesarPedido(['Ana', 'pizza', 'ensalada']), ['bebida', 'pizza', 'ensalada', 'Ana'])
})
test('pedido con un plato', () => {
  assert.deepEqual(procesarPedido(['Luis', 'sopa']), ['bebida', 'sopa', 'Luis'])
})
test('pedido sin platos', () => {
  assert.deepEqual(procesarPedido(['Sara']), ['bebida', 'Sara'])
})
test('conserva el orden de los platos', () => {
  assert.deepEqual(procesarPedido(['Leo', 'a', 'b', 'c', 'd']), ['bebida', 'a', 'b', 'c', 'd', 'Leo'])
})
