// Tests del ejercicio 10: Contador privado
// Ejecuta: node --test tests/ejercicio-10.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { crearContador } = require('../ejercicios/ejercicio-10.js')

test('empieza en 0', () => assert.equal(crearContador().valor(), 0))
test('incrementa y decrementa', () => {
  const c = crearContador()
  c.incrementar()
  c.incrementar()
  c.decrementar()
  assert.equal(c.valor(), 1)
})
test('puede quedar negativo', () => {
  const c = crearContador()
  c.decrementar()
  assert.equal(c.valor(), -1)
})
test('dos contadores son independientes', () => {
  const a = crearContador()
  const b = crearContador()
  a.incrementar()
  a.incrementar()
  b.incrementar()
  assert.equal(a.valor(), 2)
  assert.equal(b.valor(), 1)
})
test('la cuenta es privada', () => {
  const c = crearContador()
  c.incrementar()
  const valores = Object.values(c).filter(v => typeof v !== 'function')
  assert.deepEqual(valores, [], 'El objeto solo debe exponer funciones')
  c.cuenta = 100
  assert.equal(c.valor(), 1)
})
