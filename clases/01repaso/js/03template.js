// Template literals
// Backticks + ${} para interpolar variables, soportan multi línea y facilitan armar HTML sin concatenar

const nombre = "Juan";
const edad = 30;
const esEstudiante = true;

// Concatenacion normal
const saludo = "Hola, soy " + nombre + " y tengo " + edad + " años.";
console.log(saludo);

// Concatenacion con template literals
const saludoTemplate = `Hola, soy ${nombre} y tengo ${edad} años.`;
console.log(saludoTemplate);

console.log(`Nombre: ${nombre}`);
console.log(`Edad: ${edad}`);
console.log(`¿Es estudiante? ${esEstudiante}`);