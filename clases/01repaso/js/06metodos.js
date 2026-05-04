// Array original
const numeros = [1, 2, 3, 4, 5];

// Metodos comunes en Arrays

// map: crea un nuevo array con los resultados de aplicar una función a cada elemento del array original
const numerosMap = numeros.map(numero => numero * 2);
console.log(numerosMap);

// filter: crea un nuevo array con los elementos que pasan una prueba
const numerosFilter = numeros.filter(numero => numero > 2);
console.log(numerosFilter);

// reduce: reduce el array a un solo valor
const numerosReduce = numeros.reduce((acumulador, numero) => acumulador + numero);
console.log(numerosReduce);

// forEach: ejecuta una función para cada elemento del array
const numerosForEach = numeros.forEach(numero => console.log(numero));
console.log(numerosForEach);

// find: encuentra el primer elemento que pasa una prueba
const numerosFind = numeros.find(numero => numero > 2);
console.log(numerosFind);

// some: verifica si al menos un elemento pasa una prueba
const numerosSome = numeros.some(numero => numero > 2);
console.log(numerosSome);

// every: verifica si todos los elementos pasan una prueba
const numerosEvery = numeros.every(numero => numero > 2);
console.log(numerosEvery);

// includes: verifica si un elemento existe en el array
const numerosIncludes = numeros.includes(2);
console.log(numerosIncludes);

// sort: ordena los elementos del array
const numerosSort = numeros.sort();
console.log(numerosSort);

// reverse: invierte el orden de los elementos del array
const numerosReverse = numeros.reverse();
console.log(numerosReverse);

// slice: crea una copia del array
const numerosSlice = numeros.slice();
console.log(numerosSlice);

// splice: elimina elementos del array
const numerosSplice = numeros.splice(2, 2);
console.log(numerosSplice);

// concat: une dos arrays
const numerosConcat = numeros.concat([6, 7, 8, 9, 10]);
console.log(numerosConcat);

// join: une los elementos del array en un string
const numerosJoin = numeros.join(", ");
console.log(numerosJoin);

// flat: aplana el array
const numerosFlat = numeros.flat();
console.log(numerosFlat);

// flatMap: aplica una función a cada elemento y aplana el resultado
const numerosFlatMap = numeros.flatMap(numero => numero * 2);
console.log(numerosFlatMap);
