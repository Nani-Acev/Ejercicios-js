// Tests del ejercicio 12: Ordenar por valor absoluto
// Ejecuta: node --test tests/ejercicio-12.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { ordenarPorAbsoluto } = require('../ejercicios/ejercicio-12.js')

test('ejemplo de la clase', () => assert.deepEqual(ordenarPorAbsoluto([5, -10, -2, -25, -7]), [-2, 5, -7, -10, -25]))
test('números pequeños', () => assert.deepEqual(ordenarPorAbsoluto([3, -1, 2]), [-1, 2, 3]))
test('ordena como números, no como texto', () => assert.deepEqual(ordenarPorAbsoluto([100, 20, 3]), [3, 20, 100]))
test('array vacío', () => assert.deepEqual(ordenarPorAbsoluto([]), []))
test('no modifica el array original', () => {
  const datos = [5, -10, -2]
  ordenarPorAbsoluto(datos)
  assert.deepEqual(datos, [5, -10, -2])
})
