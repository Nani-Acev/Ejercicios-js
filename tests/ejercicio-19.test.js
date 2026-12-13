// Tests del ejercicio 19: Palíndromo
// Ejecuta: node --test tests/ejercicio-19.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { esPalindromo } = require('../ejercicios/ejercicio-19.js')

test('frase con espacios y mayúsculas', () => assert.equal(esPalindromo('Anita lava la tina'), true))
test('una palabra', () => assert.equal(esPalindromo('Reconocer'), true))
test('no palíndromo', () => assert.equal(esPalindromo('JavaScript'), false))
test('una letra', () => assert.equal(esPalindromo('a'), true))
test('casi palíndromo', () => assert.equal(esPalindromo('abca'), false))
test('número de letras par', () => assert.equal(esPalindromo('abba'), true))
