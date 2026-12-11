// Tests del ejercicio 14: El libro más corto y el más largo
// Ejecuta: node --test tests/ejercicio-14.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { indicesMinMax } = require('../ejercicios/ejercicio-14.js')

test('ejemplo general', () => assert.deepEqual(indicesMinMax([320, 120, 560, 90, 400]), [3, 2]))
test('dos libros', () => assert.deepEqual(indicesMinMax([50, 10]), [1, 0]))
test('un solo libro', () => assert.deepEqual(indicesMinMax([200]), [0, 0]))
test('ya ordenado', () => assert.deepEqual(indicesMinMax([10, 20, 30, 40]), [0, 3]))
test('no modifica el array', () => {
  const datos = [30, 10, 20]
  indicesMinMax(datos)
  assert.deepEqual(datos, [30, 10, 20])
})
