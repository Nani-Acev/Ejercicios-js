// Tests del ejercicio 6: Suma de los primeros n números
// Ejecuta: node --test tests/ejercicio-06.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { suma } = require('../ejercicios/ejercicio-06.js')

test('suma(3) = 6', () => assert.equal(suma(3), 6))
test('suma(10) = 55', () => assert.equal(suma(10), 55))
test('suma(1) = 1', () => assert.equal(suma(1), 1))
test('suma(0) = 0', () => assert.equal(suma(0), 0))
test('suma(100) = 5050', () => assert.equal(suma(100), 5050))
test('es recursiva y sin bucles', () => {
  const codigo = suma.toString()
  assert.ok(/suma\s*\(/.test(codigo.slice(codigo.indexOf('{'))), 'La función debe llamarse a sí misma')
  assert.ok(!/\b(for|while)\b/.test(codigo), 'No uses bucles')
})
