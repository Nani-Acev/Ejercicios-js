# Algoritmia en JavaScript — 20 ejercicios

Ejercicios basados en el temario de [aprendejavascript.dev](https://www.aprendejavascript.dev/), ordenados de menor a mayor dificultad.

## Requisitos

Node.js 22 o superior (`node -v` para comprobarlo). No hay que instalar nada más: los tests usan el runner que ya trae Node.

## Cómo trabajar

1. Abre `ejercicios/ejercicio-01.js`. Arriba están el enunciado, los ejemplos, la explicación y una pista.
2. Escribe tu solución dentro de la función, donde dice `// tu código aquí`.
3. Verifica tu solución:

   ```bash
   node --test tests/ejercicio-01.test.js
   ```

   o con npm: `npm run test:01`

4. Si un test falla, lee el mensaje: dice qué caso falló, qué esperaba y qué devolvió tu función.
5. Cuando todos pasen, escribe en el comentario "CÓMO LO RESOLVÍ" cómo lo pensaste.

Para correr todos los tests a la vez: `npm test`

## Reglas

- No modifiques los archivos de `tests/` ni borres la línea `module.exports` de cada ejercicio.
- No cambies el nombre de las funciones.
- No uses IA ni copies soluciones: el objetivo es razonar el algoritmo.
- Algunos tests revisan cómo lo resolviste (por ejemplo, que uses recursión o que no uses `indexOf` en la búsqueda binaria).

## Ejercicios

### Nivel 1 — Fundamentos

| # | Ejercicio | Función | Clase |
| --- | --- | --- | --- |
| 01 | Clasificar un número | `clasificarNumero` | [ver clase](https://www.aprendejavascript.dev/clase/estructuras-de-control/condicional-if) |
| 02 | FizzBuzz | `fizzBuzz` | [ver clase](https://www.aprendejavascript.dev/clase/estructuras-de-control/bucles-con-for) |
| 03 | Contar dígitos | `contarDigitos` | [ver clase](https://www.aprendejavascript.dev/clase/estructuras-de-control/bucles-con-while) |
| 04 | Nombre del día | `nombreDia` | [ver clase](https://www.aprendejavascript.dev/clase/estructuras-de-control/switch) |
| 05 | Calculadora con funciones flecha | `sumar`, `restar`, `multiplicar`, `dividir`, `operar` | [ver clase](https://www.aprendejavascript.dev/clase/funciones/flecha) |

### Nivel 2 — Recursividad y arrays básicos

| # | Ejercicio | Función | Clase |
| --- | --- | --- | --- |
| 06 | Suma de los primeros n números | `suma` | [ver clase](https://www.aprendejavascript.dev/clase/funciones/recursividad) |
| 07 | Fibonacci | `fibonacci` | [ver clase](https://www.aprendejavascript.dev/clase/funciones/recursividad) |
| 08 | Procesar pedido | `procesarPedido` | [ver clase](https://www.aprendejavascript.dev/clase/arrays/metodos) |
| 09 | Suma de números pares | `sumarPares` | [ver clase](https://www.aprendejavascript.dev/clase/arrays/iteracion) |
| 10 | Contador privado | `crearContador` | [ver clase](https://www.aprendejavascript.dev/clase/funciones/closures) |

### Nivel 3 — Búsqueda, orden y transformación

| # | Ejercicio | Función | Clase |
| --- | --- | --- | --- |
| 11 | ¿Todas terminan en "a"? | `todasTerminanEnA` | [ver clase](https://www.aprendejavascript.dev/clase/arrays/buscar) |
| 12 | Ordenar por valor absoluto | `ordenarPorAbsoluto` | [ver clase](https://www.aprendejavascript.dev/clase/arrays/ordenar) |
| 13 | Palabras más largas que una posición | `filtrarPorIndice` | [ver clase](https://www.aprendejavascript.dev/clase/arrays/transformacion) |
| 14 | El libro más corto y el más largo | `indicesMinMax` | [ver clase](https://www.aprendejavascript.dev/clase/arrays/algoritmos) |
| 15 | Búsqueda binaria | `busquedaBinaria` | [ver clase](https://www.aprendejavascript.dev/clase/arrays/algoritmos) |

### Nivel 4 — Matrices, objetos, strings, Sets y Maps

| # | Ejercicio | Función | Clase |
| --- | --- | --- | --- |
| 16 | Encontrar "JavaScript" en una matriz | `findJavaScript` | [ver clase](https://www.aprendejavascript.dev/clase/arrays/matrices) |
| 17 | Propiedades booleanas | `propiedadesBooleanas` | [ver clase](https://www.aprendejavascript.dev/clase/objetos/iterar) |
| 18 | Intersección sin duplicados | `interseccion` | [ver clase](https://www.aprendejavascript.dev/clase/sets-y-maps/operaciones) |
| 19 | Palíndromo | `esPalindromo` | [ver clase](https://www.aprendejavascript.dev/clase/tipos-de-datos-primitivos/string) |
| 20 | Frecuencia de palabras | `contarPalabras`, `masRepetida` | [ver clase](https://www.aprendejavascript.dev/clase/sets-y-maps/map) |

## Evaluación (10 puntos por ejercicio)

| Criterio | Qué se revisa | Puntos |
| --- | --- | --- |
| Funciona | Pasa todos los tests | 4 |
| Lógica | El algoritmo es razonable; no recorre datos de más | 2 |
| Legibilidad | Nombres claros, funciones cortas, sin código repetido | 2 |
| Explicación | El comentario "CÓMO LO RESOLVÍ" explica el razonamiento | 2 |
