// Tests del ejercicio 18: Intersección sin duplicados
// Ejecuta: node --test tests/ejercicio-18.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { interseccion } = require('../ejercicios/ejercicio-18.js')

// El orden del resultado no importa: se ordena antes de comparar
const ordenado = arr => [...arr].sort((x, y) => x - y)

test('ejemplo de la clase', () => assert.deepEqual(ordenado(interseccion([1, 2, 3, 4], [3, 4, 5, 6])), [3, 4]))
test('sin duplicados', () => assert.deepEqual(ordenado(interseccion([1, 1, 2], [1, 1])), [1]))
test('sin elementos en común', () => assert.deepEqual(interseccion([1, 2], [3]), []))
test('un array vacío', () => assert.deepEqual(interseccion([], [1, 2]), []))
test('arrays iguales', () => assert.deepEqual(ordenado(interseccion([5, 3, 1], [1, 3, 5])), [1, 3, 5]))
test('devuelve un array', () => assert.ok(Array.isArray(interseccion([1], [1])), 'Debe devolver un array, no un Set'))
