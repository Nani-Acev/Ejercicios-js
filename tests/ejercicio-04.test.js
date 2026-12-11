// Tests del ejercicio 4: Nombre del día
// Ejecuta: node --test tests/ejercicio-04.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { nombreDia } = require('../ejercicios/ejercicio-04.js')

const dias = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']
dias.forEach((dia, i) => {
  test(`${i + 1} es ${dia}`, () => assert.equal(nombreDia(i + 1), dia))
})
test('0 es inválido', () => assert.equal(nombreDia(0), 'inválido'))
test('9 es inválido', () => assert.equal(nombreDia(9), 'inválido'))
test('"1" (string) es inválido', () => assert.equal(nombreDia('1'), 'inválido'))
test('usa switch', () => assert.ok(nombreDia.toString().includes('switch'), 'Resuélvelo con switch'))
