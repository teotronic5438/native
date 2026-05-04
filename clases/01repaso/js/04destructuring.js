// Destructuring
// Es una forma de extraer valores de arrays u objetos y asignarlos a variables

const persona = { nombre: "Juan", edad: 30, esEstudiante: true };

// Destructuring de objetos
const { nombre, edad, esEstudiante } = persona;

console.log(nombre);
console.log(edad);
console.log(esEstudiante);

// Destructuring de arrays
const numeros = [1, 2, 3, 4, 5];

// Destructuring de primer, segundo y tercer elemento
const [primero, segundo, tercero] = numeros;

console.log("Primero: ", primero);
console.log("Segundo: ", segundo);
console.log("Tercero: ", tercero);


// Destructuring de arrays con saltos
const numerosSaltos = [1, 2, 3, 4, 5];

// Destructuring de cuarto y quinto elemento
const [, , , cuarto, quinto] = numerosSaltos;

console.log("Cuarto: ", cuarto);
console.log("Quinto: ", quinto);