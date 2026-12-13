// Tests del ejercicio 11: ¿Todas terminan en "a"?
// Ejecuta: node --test tests/ejercicio-11.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { todasTerminanEnA } = require('../ejercicios/ejercicio-11.js')

test('todas terminan en a', () => assert.equal(todasTerminanEnA(['casa', 'mesa', 'silla']), true))
test('una no termina en a', () => assert.equal(todasTerminanEnA(['casa', 'perro', 'mesa']), false))
test('array vacío', () => assert.equal(todasTerminanEnA([]), true))
test('una sola palabra que no cumple', () => assert.equal(todasTerminanEnA(['sol']), false))
test('"a" en mayúscula no cuenta', () => assert.equal(todasTerminanEnA(['casA']), false))
test('devuelve booleano', () => assert.equal(typeof todasTerminanEnA(['casa']), 'boolean'))
