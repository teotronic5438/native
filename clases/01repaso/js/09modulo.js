// Mostraremos distintas formas de importar

// Importacion
// import Calculadora, { PI, calcularArea } from "./08es6.js";

// console.log(PI);
// console.log(calcularArea(10));
// console.log(Calculadora.sumar(10, 20));

// Importacion con alias
import calc, { PI as pi, calcularArea as area } from "./08es6.js";

console.log(pi);
console.log(area(10));
console.log(calc.sumar(10, 20));
