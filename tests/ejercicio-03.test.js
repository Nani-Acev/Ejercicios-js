// Tests del ejercicio 3: Contar dígitos
// Ejecuta: node --test tests/ejercicio-03.test.js
// No modifiques este archivo.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { contarDigitos } = require('../ejercicios/ejercicio-03.js')

test('12345 tiene 5 dígitos', () => assert.equal(contarDigitos(12345), 5))
test('-907 tiene 3 dígitos', () => assert.equal(contarDigitos(-907), 3))
test('0 tiene 1 dígito', () => assert.equal(contarDigitos(0), 1))
test('7 tiene 1 dígito', () => assert.equal(contarDigitos(7), 1))
test('1000000 tiene 7 dígitos', () => assert.equal(contarDigitos(1000000), 7))
test('no convierte a string', () => {
  const codigo = contarDigitos.toString()
  assert.ok(!/String\(|toString\(|\.length|`/.test(codigo), 'No uses String(), toString(), .length ni template strings')
})
