// Tests del ejercicio 7: Fibonacci
// Ejecuta: node --test tests/ejercicio-07.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { fibonacci } = require('../ejercicios/ejercicio-07.js')

test('fibonacci(0) = 0', () => assert.equal(fibonacci(0), 0))
test('fibonacci(1) = 1', () => assert.equal(fibonacci(1), 1))
test('fibonacci(2) = 1', () => assert.equal(fibonacci(2), 1))
test('fibonacci(6) = 8', () => assert.equal(fibonacci(6), 8))
test('fibonacci(10) = 55', () => assert.equal(fibonacci(10), 55))
test('fibonacci(20) = 6765', () => assert.equal(fibonacci(20), 6765))
test('es recursiva', () => {
  const codigo = fibonacci.toString()
  assert.ok(/fibonacci\s*\(/.test(codigo.slice(codigo.indexOf('{'))), 'La función debe llamarse a sí misma')
})
