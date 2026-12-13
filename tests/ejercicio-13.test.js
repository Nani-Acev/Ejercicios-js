// Tests del ejercicio 13: Palabras más largas que una posición
// Ejecuta: node --test tests/ejercicio-13.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { filtrarPorIndice } = require('../ejercicios/ejercicio-13.js')

test('posición 3', () => {
  assert.deepEqual(filtrarPorIndice(['hola', 'a', 'programar', 'js', 'sol'], 'js'), ['hola', 'programar'])
})
test('posición 0: pasan todas', () => {
  assert.deepEqual(filtrarPorIndice(['sol', 'luna'], 'sol'), ['sol', 'luna'])
})
test('longitud igual al índice no pasa', () => {
  assert.deepEqual(filtrarPorIndice(['ab', 'cd', 'x'], 'x'), [])
})
test('no modifica el array', () => {
  const datos = ['uno', 'dos', 'tres']
  filtrarPorIndice(datos, 'dos')
  assert.deepEqual(datos, ['uno', 'dos', 'tres'])
})
