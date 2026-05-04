// Spread y Rest
// Spread: expande los elementos de un array u objeto
// Rest: agrupa los elementos de un array u objeto

const numeros = [1, 2, 3, 4, 5];

// Spread
const numerosSpread = [...numeros];
console.log("Spread: ", numerosSpread);



// Rest
const numerosRest = (...numeros) => numeros;
console.log("Rest: ", numerosRest);

// Spread en objetos
const persona = { nombre: "Juan", edad: 30, esEstudiante: true };
const personaSpread = { ...persona };
console.log(personaSpread);

// Rest en objetos
const personaRest = ({ nombre, edad, esEstudiante }) => ({ nombre, edad, esEstudiante });
console.log(personaRest);




// Spread en arrays
const numerosSpreadArray = [...numeros, 6, 7, 8, 9, 10];
console.log(numerosSpreadArray);

// Rest en arrays
const numerosRestArray = (...numeros) => numeros;
console.log(numerosRestArray);

// Spread en objetos
const personaSpreadObject = { ...persona, edad: 31 };
console.log(personaSpreadObject);

// Rest en objetos
const personaRestObject = ({ nombre, edad, esEstudiante }) => ({ nombre, edad, esEstudiante });
console.log(personaRestObject);




/* Rest Operator (...) */
// Es el mismo símbolo que spread, pero usado en contextos diferentes.
// Mientras spread expande, rest "agrupa" elementos en un array.


/* Definición breve */
// El rest operator recolecta múltiples elementos y los condensa en un solo array (u objeto). Se usa principalmente en parámetros de funciones y en desestructuración.