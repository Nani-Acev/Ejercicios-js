/**
 * EJERCICIO 17 — Propiedades booleanas
 * Clase: https://www.aprendejavascript.dev/clase/objetos/iterar
 * (Basado en el ejercicio de la clase)
 *
 * ENUNCIADO
 * Crea propiedadesBooleanas(objeto) que devuelva un array con los nombres de
 * las propiedades cuyo valor sea un booleano.
 *
 * EJEMPLOS
 * propiedadesBooleanas({ a: true, b: 42, c: false })   // ['a', 'c']
 * propiedadesBooleanas({ activo: "true", edad: 20 })  // []
 *
 * EXPLICACIÓN
 * Los objetos no se recorren como los arrays. Object.entries los convierte en
 * pares [clave, valor], y sobre eso ya puedes usar filter y map. Para saber si un
 * valor es booleano, typeof valor === "boolean".
 *
 * PISTA
 * Ojo con el segundo caso: "true" es un string, no un booleano. No compares
 * con == true.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-17.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Convertí el objeto a pares clave-valor con Object.entries, filtré los pares
 * cuyo valor tuviera tipo boolean y convertí el resultado a solo nombres de clave.
 */

function propiedadesBooleanas(objeto) {
  return Object.entries(objeto)
    .filter(([, valor]) => typeof valor === 'boolean')
    .map(([clave]) => clave)
}

// No borres esta línea: permite que los tests usen tu función
module.exports = { propiedadesBooleanas }
