// Tests del ejercicio 1: Clasificar un número
// Ejecuta: node --test tests/ejercicio-01.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { clasificarNumero } = require('../ejercicios/ejercicio-01.js')

test('positivo par', () => assert.equal(clasificarNumero(8), 'positivo par'))
test('positivo impar', () => assert.equal(clasificarNumero(7), 'positivo impar'))
test('negativo impar', () => assert.equal(clasificarNumero(-3), 'negativo impar'))
test('negativo par', () => assert.equal(clasificarNumero(-10), 'negativo par'))
test('cero', () => assert.equal(clasificarNumero(0), 'cero'))
