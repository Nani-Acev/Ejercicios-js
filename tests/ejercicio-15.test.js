// Tests del ejercicio 15: Búsqueda binaria
// Ejecuta: node --test tests/ejercicio-15.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { busquedaBinaria } = require('../ejercicios/ejercicio-15.js')

const datos = [1, 3, 5, 7, 9, 11]
test('encuentra un elemento del medio', () => assert.equal(busquedaBinaria(datos, 7), 3))
test('encuentra el primero', () => assert.equal(busquedaBinaria(datos, 1), 0))
test('encuentra el último', () => assert.equal(busquedaBinaria(datos, 11), 5))
test('no encontrado devuelve -1', () => assert.equal(busquedaBinaria(datos, 4), -1))
test('array vacío', () => assert.equal(busquedaBinaria([], 5), -1))
test('array grande', () => {
  const grande = Array.from({ length: 100000 }, (_, i) => i * 2)
  assert.equal(busquedaBinaria(grande, 123456), 61728)
  assert.equal(busquedaBinaria(grande, 123457), -1)
})
test('no usa métodos de búsqueda', () => {
  assert.ok(!/indexOf|includes|find/.test(busquedaBinaria.toString()), 'Implementa la búsqueda tú mismo')
})
