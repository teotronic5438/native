var nombre = "Juan";
var edad = 30;
var esEstudiante = true;
/*
console.log("Nombre: " + nombre);
console.log("Edad: " + edad);
console.log("¿Es estudiante? " + esEstudiante);
*/

// Variable let
// Permite reasignar su valor pero no redeclararla
// Su alcance es de bloque, lo que significa que solo existe dentro del bloque donde se declara
let ciudad = "Madrid";
// console.log("Ciudad: " + ciudad);

if(true){
    let ciudad = "Barcelona"; // Esta variable es diferente a la de fuera del bloque
    // console.log("Ciudad dentro del bloque: " + ciudad);
}
// console.log("Ciudad fuera del bloque: " + ciudad);

// const -> constante
// No puede ser redeclarada ni reasignada
const PI = 3.14159;
console.log("Valor de PI: " + PI);


// objetos
const zapatilla = {color: "rojo", marca: 'vans'};

// dot notation
console.log(zapatilla.color); // rojo
console.log(zapatilla.marca); // vans

// array es based zero: es decir que el primer elemento tiene indice 0
const zapatillas = [{color: "rojo", marca: 'vans'}, {color: "azul", marca: 'nike'}];


// scafolding: es una tecnica que se utiliza para crear la estructura basica de un proyecto, es decir, 
// crear las carpetas y archivos necesarios para empezar a trabajar en el proyecto.