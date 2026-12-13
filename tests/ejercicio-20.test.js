// Tests del ejercicio 20: Frecuencia de palabras
// Ejecuta: node --test tests/ejercicio-20.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { contarPalabras, masRepetida } = require('../ejercicios/ejercicio-20.js')

const frase = 'el sol y el mar y el cielo'

test('contarPalabras devuelve un Map', () => assert.ok(contarPalabras(frase) instanceof Map, 'Debe devolver un Map'))
test('cuenta cada palabra', () => {
  assert.deepEqual(contarPalabras(frase), new Map([['el', 3], ['sol', 1], ['y', 2], ['mar', 1], ['cielo', 1]]))
})
test('una sola palabra', () => assert.deepEqual(contarPalabras('hola'), new Map([['hola', 1]])))
test('masRepetida', () => assert.deepEqual(masRepetida(frase), ['el', 3]))
test('masRepetida con empate devuelve la primera', () => assert.deepEqual(masRepetida('a b b a'), ['a', 2]))
