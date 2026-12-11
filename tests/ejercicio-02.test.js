// Tests del ejercicio 2: FizzBuzz
// Ejecuta: node --test tests/ejercicio-02.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { fizzBuzz } = require('../ejercicios/ejercicio-02.js')

test('n = 5', () => assert.deepEqual(fizzBuzz(5), [1, 2, 'Fizz', 4, 'Buzz']))
test('n = 15', () => assert.deepEqual(fizzBuzz(15), [1, 2, 'Fizz', 4, 'Buzz', 'Fizz', 7, 8, 'Fizz', 'Buzz', 11, 'Fizz', 13, 14, 'FizzBuzz']))
test('n = 1', () => assert.deepEqual(fizzBuzz(1), [1]))
test('n = 0 devuelve array vacío', () => assert.deepEqual(fizzBuzz(0), []))
test('longitud correcta', () => assert.equal(fizzBuzz(100).length, 100))
