// Tests del ejercicio 5: Calculadora con funciones flecha
// Ejecuta: node --test tests/ejercicio-05.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { sumar, restar, multiplicar, dividir, operar } = require('../ejercicios/ejercicio-05.js')

test('sumar', () => assert.equal(sumar(2, 3), 5))
test('restar', () => assert.equal(restar(10, 4), 6))
test('multiplicar', () => assert.equal(multiplicar(6, 3), 18))
test('dividir', () => assert.equal(dividir(9, 3), 3))
test('operar con +', () => assert.equal(operar(2, 3, '+'), 5))
test('operar con -', () => assert.equal(operar(2, 3, '-'), -1))
test('operar con *', () => assert.equal(operar(6, 3, '*'), 18))
test('operar con /', () => assert.equal(operar(7, 2, '/'), 3.5))
test('dividir entre 0 devuelve null', () => assert.equal(operar(6, 0, '/'), null))
test('operador desconocido devuelve null', () => assert.equal(operar(6, 3, '%'), null))
test('son funciones flecha', () => {
  for (const fn of [sumar, restar, multiplicar, dividir]) {
    assert.ok(!('prototype' in fn), `${fn.name} debe ser una función flecha`)
  }
})
