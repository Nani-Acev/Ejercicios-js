// Tests del ejercicio 16: Encontrar "JavaScript" en una matriz
// Ejecuta: node --test tests/ejercicio-16.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { findJavaScript } = require('../ejercicios/ejercicio-16.js')

test('ejemplo de la clase', () => {
  assert.deepEqual(findJavaScript([
    ['HTML', 'CSS', 'JavaScript'],
    ['Java', 'C++', 'Python'],
    ['Ruby', 'Go', 'Swift']
  ]), [0, 2])
})
test('en la última fila', () => {
  assert.deepEqual(findJavaScript([['Go', 'Rust'], ['C', 'JavaScript']]), [1, 1])
})
test('filas de distinto tamaño', () => {
  assert.deepEqual(findJavaScript([['PHP'], ['Java', 'Kotlin', 'JavaScript']]), [1, 2])
})
test('no encontrado', () => assert.deepEqual(findJavaScript([['PHP'], ['Rust']]), [-1, -1]))
test('matriz vacía', () => assert.deepEqual(findJavaScript([]), [-1, -1]))
test('distingue mayúsculas', () => assert.deepEqual(findJavaScript([['javascript']]), [-1, -1]))
