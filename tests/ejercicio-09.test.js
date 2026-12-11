// Tests del ejercicio 9: Suma de números pares
// Ejecuta: node --test tests/ejercicio-09.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { sumarPares } = require('../ejercicios/ejercicio-09.js')

test('mezcla de pares e impares', () => assert.equal(sumarPares([1, 2, 3, 4, 5, 6]), 12))
test('solo impares', () => assert.equal(sumarPares([1, 3, 5]), 0))
test('array vacío', () => assert.equal(sumarPares([]), 0))
test('con negativos', () => assert.equal(sumarPares([-2, 3]), -2))
test('con ceros', () => assert.equal(sumarPares([0, 0, 4]), 4))
test('no modifica el array', () => {
  const datos = [1, 2, 3, 4]
  sumarPares(datos)
  assert.deepEqual(datos, [1, 2, 3, 4])
})
