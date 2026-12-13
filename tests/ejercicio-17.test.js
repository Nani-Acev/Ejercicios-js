// Tests del ejercicio 17: Propiedades booleanas
// Ejecuta: node --test tests/ejercicio-17.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { propiedadesBooleanas } = require('../ejercicios/ejercicio-17.js')

test('ejemplo de la clase', () => assert.deepEqual(propiedadesBooleanas({ a: true, b: 42, c: false }), ['a', 'c']))
test('string "true" no es booleano', () => assert.deepEqual(propiedadesBooleanas({ activo: 'true', edad: 20 }), []))
test('objeto vacío', () => assert.deepEqual(propiedadesBooleanas({}), []))
test('valores engañosos', () => {
  assert.deepEqual(propiedadesBooleanas({ a: 0, b: 1, c: null, d: undefined, e: '', f: false }), ['f'])
})
test('todas booleanas', () => assert.deepEqual(propiedadesBooleanas({ x: true, y: true }), ['x', 'y']))
